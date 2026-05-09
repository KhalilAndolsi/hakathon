'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Package } from 'lucide-react';
import Link from 'next/link';

interface OrderItem {
  id: string;
  productName: string;
  price: number;
  quantity: number;
}

interface Order {
  id: string;
  orderNumber: string;
  firstName: string;
  lastName: string;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
}

const statusColors: Record<string, string> = {
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  SHIPPED: 'bg-purple-100 text-purple-800',
  DELIVERED: 'bg-green-100 text-green-800',
  CANCELLED: 'bg-red-100 text-red-800',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await fetch('/api/orders');
      if (!res.ok) throw new Error('Failed to fetch orders');
      const data = await res.json();
      setOrders(data);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading orders...</div>;
  }

  return (
    <div className="min-h-screen bg-stone-50 p-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">My Orders</h1>

        {orders.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
            <Package className="w-16 h-16 text-stone-300" />
            <h2 className="text-2xl font-semibold text-stone-800">No orders yet</h2>
            <p className="text-stone-600 max-w-xs">Start shopping to create your first order</p>
            <Link href="/products">
              <Button className="mt-4 rounded-xl">Start Shopping</Button>
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <Link key={order.id} href={`/order-confirmation/${order.id}`}>
                <Card className="hover:border-stone-300 transition-colors cursor-pointer">
                  <CardContent className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
                      {/* Order Number and Date */}
                      <div>
                        <p className="text-sm text-stone-600">Order Number</p>
                        <p className="font-semibold text-stone-900">{order.orderNumber}</p>
                        <p className="text-xs text-stone-500 mt-1">
                          {new Date(order.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      {/* Items Count */}
                      <div>
                        <p className="text-sm text-stone-600">Items</p>
                        <p className="font-semibold text-stone-900">
                          {order.items.length} {order.items.length === 1 ? 'item' : 'items'}
                        </p>
                      </div>

                      {/* Status */}
                      <div>
                        <p className="text-sm text-stone-600 mb-2">Status</p>
                        <Badge className={statusColors[order.status] || 'bg-stone-100 text-stone-800'}>
                          {order.status}
                        </Badge>
                      </div>

                      {/* Total */}
                      <div>
                        <p className="text-sm text-stone-600">Total</p>
                        <p className="font-semibold text-stone-900">${order.total.toFixed(2)}</p>
                      </div>

                      {/* Action */}
                      <div className="text-right">
                        <Button
                          variant="outline"
                          size="sm"
                          className="rounded-lg"
                          onClick={(e) => {
                            e.preventDefault();
                          }}
                        >
                          View Details
                        </Button>
                      </div>
                    </div>

                    {/* Items Preview */}
                    <div className="mt-4 pt-4 border-t border-stone-200">
                      <p className="text-xs text-stone-600 mb-2">Items:</p>
                      <div className="flex flex-wrap gap-2">
                        {order.items.map((item) => (
                          <span key={item.id} className="text-xs bg-stone-100 px-2 py-1 rounded">
                            {item.productName} (x{item.quantity})
                          </span>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
