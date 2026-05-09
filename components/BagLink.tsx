'use client';

import { useBagStore } from '@/lib/stores/bagStore';
import { ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';

export function BagLink() {
  const [mounted, setMounted] = useState(false);
  const getTotalItems = useBagStore((state) => state.getTotalItems);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const totalItems = getTotalItems();

  return (
    <Link href="/bag" className="relative">
      <button className="p-2 hover:bg-stone-100 rounded-lg transition-colors flex items-center gap-2">
        <ShoppingBag className="w-5 h-5 text-stone-700" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-red-600 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
            {totalItems > 9 ? '9+' : totalItems}
          </span>
        )}
      </button>
    </Link>
  );
}
