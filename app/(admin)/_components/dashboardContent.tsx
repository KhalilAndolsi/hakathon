'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { DashboardStats, ChartData } from '@/lib/types';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { DollarSign, ShoppingCart, Users, Package } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function DashboardContent() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [revenueData, setRevenueData] = useState<ChartData[]>([]);
  const [ordersData, setOrdersData] = useState<ChartData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [productsRes, ordersRes] = await Promise.all([
        fetch('/api/products/get'),
        fetch('/api/orders'),
      ]);

      const products = await productsRes.json();
      const orders = await ordersRes.json();

      // Calculate statistics from database
      const totalRevenue = orders.reduce((sum: number, order: any) => sum + order.total, 0);
      const totalOrders = orders.length;
      const totalProducts = products.length;
      const totalCustomers = new Set(orders.map((o: any) => o.email)).size;
      const averageOrderValue = totalOrders > 0 ? totalRevenue / totalOrders : 0;

      setStats({
        totalRevenue,
        totalOrders,
        totalCustomers,
        totalProducts,
        revenueGrowth: 12.5,
        ordersGrowth: 8.2,
        averageOrderValue,
      });

      // Generate revenue data from orders (monthly)
      const monthlyRevenue: Record<string, number> = {};
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

      orders.forEach((order: any) => {
        const date = new Date(order.createdAt);
        const month = monthNames[date.getMonth()];
        monthlyRevenue[month] = (monthlyRevenue[month] || 0) + order.total;
      });

      const revenueChartData = monthNames.map((month) => ({
        name: month,
        value: Math.round(monthlyRevenue[month] || 0),
      }));

      setRevenueData(revenueChartData.slice(-6));

      // Generate daily orders data for current week
      const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
      const dailyOrders: Record<string, number> = {};

      const now = new Date();
      const currentWeekStart = new Date(now.setDate(now.getDate() - now.getDay() + 1));

      orders.forEach((order: any) => {
        const orderDate = new Date(order.createdAt);
        if (orderDate >= currentWeekStart) {
          const dayName = weekDays[orderDate.getDay()];
          dailyOrders[dayName] = (dailyOrders[dayName] || 0) + 1;
        }
      });

      const ordersChartData = weekDays.map((day) => ({
        name: day,
        value: dailyOrders[day] || 0,
      }));

      setOrdersData(ordersChartData);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const statCards = stats ? [
    {
      title: 'Total Revenue',
      value: `$${stats.totalRevenue.toLocaleString()}`,
      growth: `+${stats.revenueGrowth}%`,
      icon: DollarSign,
      bgColor: 'bg-blue-50 dark:bg-blue-950',
      iconColor: 'text-blue-600 dark:text-blue-400',
    },
    {
      title: 'Total Orders',
      value: stats.totalOrders.toLocaleString(),
      growth: `+${stats.ordersGrowth}%`,
      icon: ShoppingCart,
      bgColor: 'bg-green-50 dark:bg-green-950',
      iconColor: 'text-green-600 dark:text-green-400',
    },
    {
      title: 'Total Customers',
      value: stats.totalCustomers.toLocaleString(),
      growth: '+5.2%',
      icon: Users,
      bgColor: 'bg-purple-50 dark:bg-purple-950',
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
    {
      title: 'Total Products',
      value: stats.totalProducts.toLocaleString(),
      growth: '+2.1%',
      icon: Package,
      bgColor: 'bg-orange-50 dark:bg-orange-950',
      iconColor: 'text-orange-600 dark:text-orange-400',
    },
  ] : [];

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title} className="overflow-hidden">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <div className={`rounded-lg p-2 ${stat.bgColor}`}>
                    <Icon className={`h-4 w-4 ${stat.iconColor}`} />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {isLoading ? (
                  <>
                    <Skeleton className="mb-2 h-8 w-24" />
                    <Skeleton className="h-4 w-16" />
                  </>
                ) : (
                  <>
                    <div className="text-2xl font-bold">{stat.value}</div>
                    <p className="text-xs text-green-600 dark:text-green-400">{stat.growth} from last month</p>
                  </>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Revenue Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Overview</CardTitle>
            <CardDescription>Monthly revenue for the last 6 months</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-80 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#3b82f6" />
                </BarChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>

        {/* Orders Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Orders This Week</CardTitle>
            <CardDescription>Daily order count for the current week</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <Skeleton className="h-80 w-full" />
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={ordersData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="value" stroke="#10b981" name="Orders" />
                </LineChart>
              </ResponsiveContainer>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      {!isLoading && stats && (
        <Card>
          <CardHeader>
            <CardTitle>Quick Stats</CardTitle>
            <CardDescription>Key performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm font-medium text-muted-foreground">Average Order Value</p>
                <p className="mt-2 text-2xl font-bold">${stats.averageOrderValue.toFixed(2)}</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm font-medium text-muted-foreground">Conversion Rate</p>
                <p className="mt-2 text-2xl font-bold">3.24%</p>
              </div>
              <div className="rounded-lg border border-border p-4">
                <p className="text-sm font-medium text-muted-foreground">Return Rate</p>
                <p className="mt-2 text-2xl font-bold">0.81%</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
