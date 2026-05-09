'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Check, Package, Truck } from 'lucide-react';
import Link from 'next/link';

interface Order {
  id: string;
  orderNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  subtotal: number;
  tax: number;
  shipping: number;
  total: number;
  status: string;
  notes?: string;
  createdAt: string;
  items: Array<{
    id: string;
    productName: string;
    price: number;
    quantity: number;
  }>;
}

export default function OrderConfirmationPage() {
  const params = useParams();
  const orderId = params.id as string;
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrder();
  }, [orderId]);

  const fetchOrder = async () => {
    try {
      const res = await fetch(`/api/orders/${orderId}`);
      if (!res.ok) throw new Error('Failed to fetch order');
      const data = await res.json();
      setOrder(data);
    } catch (error) {
      console.error('Failed to fetch order:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (!order) {
    return (
      <div className="min-h-screen bg-stone-50 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
            <h2 className="text-2xl font-semibold text-stone-800">Order not found</h2>
            <Link href="/products">
              <Button className="mt-4 rounded-xl">Continue Shopping</Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Success Message */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold text-stone-900 mb-2">Order Confirmed!</h1>
          <p className="text-stone-600">
            Thank you for your order. Your order number is{' '}
            <span className="font-semibold">{order.orderNumber}</span>
          </p>
        </div>

        {/* Order Details */}
        <div className="space-y-6">
          {/* Status */}
          <Card>
            <CardHeader>
              <CardTitle>Order Status</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex justify-between items-center mb-4">
                    <div className="text-center flex-1">
                      <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                        <Check className="w-6 h-6" />
                      </div>
                      <p className="text-xs font-semibold text-stone-900">Order Placed</p>
                    </div>
                    <div className="flex-1 h-1 bg-stone-300 mx-2"></div>
                    <div className="text-center flex-1">
                      <div className="w-10 h-10 bg-stone-300 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                        <Package className="w-6 h-6" />
                      </div>
                      <p className="text-xs font-semibold text-stone-600">Processing</p>
                    </div>
                    <div className="flex-1 h-1 bg-stone-300 mx-2"></div>
                    <div className="text-center flex-1">
                      <div className="w-10 h-10 bg-stone-300 text-white rounded-full flex items-center justify-center mx-auto mb-2">
                        <Truck className="w-6 h-6" />
                      </div>
                      <p className="text-xs font-semibold text-stone-600">Shipped</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-sm text-blue-900">
                  We'll notify you via email when your order is shipped. You'll receive it within 5-7 business days.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Shipping Address */}
          <Card>
            <CardHeader>
              <CardTitle>Shipping Address</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium text-stone-900">
                {order.firstName} {order.lastName}
              </p>
              <p className="text-stone-600">{order.address}</p>
              <p className="text-stone-600">
                {order.city}, {order.state} {order.zipCode}
              </p>
              <p className="text-stone-600">{order.country}</p>
              <p className="text-sm text-stone-500 mt-2">{order.email}</p>
              <p className="text-sm text-stone-500">{order.phone}</p>
            </CardContent>
          </Card>

          {/* Items */}
          <Card>
            <CardHeader>
              <CardTitle>Order Items</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center pb-4 border-b last:border-0"
                >
                  <div>
                    <p className="font-medium text-stone-900">{item.productName}</p>
                    <p className="text-sm text-stone-600">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-semibold text-stone-900">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Order Summary */}
          <Card>
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <span className="text-stone-600">Subtotal</span>
                <span className="font-medium">${order.subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-600">Tax</span>
                <span className="font-medium">${order.tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-600">Shipping</span>
                <span className="font-medium">
                  {order.shipping === 0 ? 'Free' : `$${order.shipping.toFixed(2)}`}
                </span>
              </div>
              <div className="border-t border-stone-200 pt-2 flex justify-between">
                <span className="font-semibold text-stone-900">Total</span>
                <span className="text-xl font-bold text-stone-900">
                  ${order.total.toFixed(2)}
                </span>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 mt-4">
                <p className="text-sm font-semibold text-yellow-900 mb-1">
                  💳 Payment on Delivery
                </p>
                <p className="text-xs text-yellow-700">
                  Please have ${order.total.toFixed(2)} ready for payment when your order arrives.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-4">
            <Link href="/orders" className="flex-1">
              <Button className="w-full rounded-xl">View My Orders</Button>
            </Link>
            <Link href="/" className="flex-1">
              <Button variant="outline" className="w-full rounded-xl">
                Continue Shopping
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
