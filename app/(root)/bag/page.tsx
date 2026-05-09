'use client';

import { useBagStore } from '@/lib/stores/bagStore';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function BagPage() {
  const [mounted, setMounted] = useState(false);
  const items = useBagStore((state) => state.items);
  const removeItem = useBagStore((state) => state.removeItem);
  const updateQuantity = useBagStore((state) => state.updateQuantity);
  const getTotalPrice = useBagStore((state) => state.getTotalPrice);
  const getTotalItems = useBagStore((state) => state.getTotalItems);
  const clearBag = useBagStore((state) => state.clearBag);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 p-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-3xl font-bold mb-8">Shopping Bag</h1>
          <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
            <ShoppingBag className="w-16 h-16 text-stone-300" />
            <h2 className="text-2xl font-semibold text-stone-800">Your bag is empty</h2>
            <p className="text-stone-600 max-w-xs">Start shopping to add items to your bag</p>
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
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Shopping Bag</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle>Items ({getTotalItems()})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex gap-4 p-4 border border-stone-200 rounded-lg hover:border-stone-300 transition-colors"
                  >
                    {/* Image */}
                    <div className="w-24 h-24 bg-stone-100 rounded-lg overflow-hidden flex-shrink-0">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-2xl">
                          📦
                        </div>
                      )}
                    </div>

                    {/* Details */}
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-stone-900">{item.name}</h3>
                        <p className="text-sm text-stone-500">{item.category}</p>
                        <div className="flex gap-2 mt-2">
                          <div
                            className="w-4 h-4 rounded-full border border-stone-300"
                            style={{ backgroundColor: item.colorValue }}
                            title={item.color}
                          />
                          <span className="text-xs text-stone-600">{item.color}</span>
                        </div>
                      </div>
                      <div className="text-lg font-bold text-stone-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex flex-col items-center justify-between">
                      <div className="flex items-center gap-2 border border-stone-200 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="p-1 hover:bg-stone-100"
                        >
                          <Minus className="w-4 h-4 text-stone-600" />
                        </button>
                        <span className="w-8 text-center font-medium text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="p-1 hover:bg-stone-100"
                        >
                          <Plus className="w-4 h-4 text-stone-600" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="p-2 text-stone-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Summary */}
          <div>
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Subtotal</span>
                  <span className="font-medium">${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Shipping</span>
                  <span className="font-medium">Free</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-stone-600">Tax</span>
                  <span className="font-medium">${(getTotalPrice() * 0.1).toFixed(2)}</span>
                </div>

                <div className="border-t border-stone-200 pt-4 flex justify-between">
                  <span className="font-semibold text-stone-900">Total</span>
                  <span className="text-xl font-bold text-stone-900">
                    ${(getTotalPrice() * 1.1).toFixed(2)}
                  </span>
                </div>

                <Link href="/checkout" className="block">
                  <Button className="w-full mt-4 rounded-xl" size="lg">
                    Proceed to Checkout
                  </Button>
                </Link>

                <Link href="/" className="block">
                  <Button variant="outline" className="w-full rounded-xl">
                    Continue Shopping
                  </Button>
                </Link>

                <button
                  onClick={clearBag}
                  className="w-full text-sm text-stone-600 hover:text-red-600 py-2"
                >
                  Clear Bag
                </button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
