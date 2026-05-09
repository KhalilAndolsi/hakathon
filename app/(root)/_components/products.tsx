'use client';

import { useState, useMemo, useEffect } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Separator } from '@/components/ui/separator';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import {
  Heart,
  SlidersHorizontal,
  X,
  ChevronDown,
  ChevronUp,
  ShoppingBag,
  Star,
  Grid3X3,
  LayoutList,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useBagStore } from '@/lib/stores/bagStore';

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  color: string;
  colorValue: string;
  sizes: string[];
  imageUrl: string;
}

interface DatabaseProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  stock: number;
  category: { name: string };
  color: { name: string };
  sizes: Array<{ name: string }>;
  media: Array<{ url: string }>;
  createdAt: string;
}

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

interface Filters {
  category: string;
  priceRange: [number, number];
}

const DEFAULT_FILTERS: Filters = {
  category: 'All',
  priceRange: [0, 1000],
};

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div>
      <button
        onClick={() => setOpen(!open)}
        className="flex w-full items-center justify-between py-3 text-sm font-semibold text-stone-800 tracking-wide uppercase"
      >
        {title}
        {open ? <ChevronUp className="w-3.5 h-3.5 text-stone-400" /> : <ChevronDown className="w-3.5 h-3.5 text-stone-400" />}
      </button>
      {open && <div className="pb-4">{children}</div>}
      <Separator className="bg-stone-100" />
    </div>
  );
}

function ProductCard({
  product,
  view,
}: {
  product: Product;
  view: 'grid' | 'list';
}) {
  const [wished, setWished] = useState(false);
  const [added, setAdded] = useState(false);
  const addItem = useBagStore((state) => state.addItem);

  const handleAdd = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      imageUrl: product.imageUrl,
      category: product.category,
      color: product.color,
      colorValue: product.colorValue || '#D1D5DB',
    });
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  if (view === 'list') {
    return (
      <div className="flex gap-5 bg-white border border-stone-100 rounded-2xl p-4 hover:border-stone-200 transition-all group">
        <div className="relative w-32 sm:w-36 h-32 sm:h-44 shrink-0 bg-stone-50 rounded-xl flex items-center justify-center overflow-hidden">
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300" />
          ) : (
            <span className="text-4xl">📦</span>
          )}
        </div>
        <div className="flex-1 flex flex-col justify-between py-1">
          <div>
            <p className="text-[11px] text-stone-400 uppercase tracking-widest mb-1">{product.category}</p>
            <h3 className="text-base font-semibold text-stone-900 mb-2">{product.name}</h3>
            <div className="flex gap-1 flex-wrap">
              {product.sizes.map(s => (
                <span key={s} className="text-[10px] border border-stone-200 rounded px-1.5 py-0.5 text-stone-500">{s}</span>
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-lg font-bold text-stone-900">${product.price.toFixed(2)}</span>
            <div className="flex gap-2">
              <Button variant="outline" size="icon" onClick={() => setWished(!wished)} className="h-9 w-9 rounded-xl border-stone-200">
                <Heart className={cn('w-4 h-4', wished ? 'fill-rose-500 text-rose-500' : 'text-stone-500')} />
              </Button>
              <Button size="sm" onClick={handleAdd} className={cn('h-9 px-4 rounded-xl text-xs font-medium transition-all', added ? 'bg-green-600 hover:bg-green-600' : 'bg-stone-900 hover:bg-stone-700')}>
                {added ? 'Added ✓' : 'Add to Bag'}
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col bg-white border border-stone-100 rounded-2xl overflow-hidden hover:border-stone-200 hover:shadow-md transition-all duration-300">
      <div className="relative bg-stone-50 h-40 sm:h-56 md:h-64 flex items-center justify-center overflow-hidden">
        {product.imageUrl ? (
          <img src={product.imageUrl} alt={product.name} className="w-full h-full aspect-square object-cover group-hover:scale-110 transition-transform duration-500" />
        ) : (
          <span className="text-8xl group-hover:scale-110 transition-transform duration-500">📦</span>
        )}
        <button
          onClick={() => setWished(!wished)}
          className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Heart className={cn('w-4 h-4', wished ? 'fill-rose-500 text-rose-500' : 'text-stone-500')} />
        </button>
        <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={handleAdd}
            className={cn(
              'w-full py-3 text-xs font-semibold tracking-wide uppercase transition-colors',
              added ? 'bg-green-600 text-white' : 'bg-stone-900 text-white hover:bg-stone-700'
            )}
          >
            {added ? 'Added to Bag ✓' : 'Quick Add'}
          </button>
        </div>
      </div>

      <div className="p-4 flex flex-col gap-2">
        <p className="text-[10px] text-stone-400 uppercase tracking-widest">{product.category}</p>
        <h3 className="text-sm font-semibold text-stone-900 leading-snug">{product.name}</h3>
        <span className="text-base font-bold text-stone-900">${product.price.toFixed(2)}</span>
      </div>
    </div>
  );
}

function FilterPanel({
  filters,
  setFilters,
  categories,
  maxPrice,
  onReset,
}: {
  filters: Filters;
  setFilters: (f: Filters) => void;
  categories: string[];
  maxPrice: number;
  onReset: () => void;
}) {
  const activeCount = (filters.category !== 'All' ? 1 : 0) + (filters.priceRange[0] > 0 || filters.priceRange[1] < maxPrice ? 1 : 0);

  return (
    <div className="flex flex-col gap-0">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-bold uppercase tracking-widest text-stone-900">Filters</h2>
        {activeCount > 0 && (
          <button onClick={onReset} className="text-xs text-stone-500 hover:text-stone-900 underline underline-offset-2">
            Clear all ({activeCount})
          </button>
        )}
      </div>

      <FilterSection title="Category">
        <div className="flex flex-col gap-1 pt-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilters({ ...filters, category: cat })}
              className={cn(
                'text-left text-sm py-1.5 px-2 rounded-lg transition-colors',
                filters.category === cat
                  ? 'bg-stone-900 text-white font-medium'
                  : 'text-stone-600 hover:bg-stone-50'
              )}
            >
              {cat}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="pt-2 px-1">
          <Slider
            min={0}
            max={maxPrice}
            step={10}
            value={filters.priceRange}
            onValueChange={(v) => setFilters({ ...filters, priceRange: v as [number, number] })}
            className="mb-3"
          />
          <div className="flex justify-between text-xs text-stone-500">
            <span>${filters.priceRange[0]}</span>
            <span>${filters.priceRange[1]}</span>
          </div>
        </div>
      </FilterSection>
    </div>
  );
}

export default function ProductsList() {
  const [products, setProducts] = useState<Product[]>([]);
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS);
  const [sort, setSort] = useState('featured');
  const [view, setView] = useState<'grid' | 'list'>('grid');
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<string[]>(['All']);
  const [maxPrice, setMaxPrice] = useState(1000);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products/get');
      const data: DatabaseProduct[] = await res.json();

      const transformed: Product[] = data.map((p) => ({
        id: p.id,
        name: p.name,
        price: p.price,
        category: p.category.name,
        color: p.color?.name || 'No Color',
        colorValue: p.color?.value || '#D1D5DB',
        sizes: p.sizes.map((s) => s.name),
        imageUrl: p.media[0]?.url || '',
      }));

      setProducts(transformed);

      const uniqueCategories = ['All', ...new Set(data.map((p) => p.category.name))];
      setCategories(uniqueCategories);

      const max = Math.max(...transformed.map((p) => p.price));
      setMaxPrice(Math.ceil(max / 100) * 100);
      setFilters({ ...filters, priceRange: [0, Math.ceil(max / 100) * 100] });
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filtered = useMemo(() => {
    let list = [...products];
    if (filters.category !== 'All') list = list.filter((p) => p.category === filters.category);
    list = list.filter((p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]);

    switch (sort) {
      case 'price-asc':
        list.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        list.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        list.sort((a, b) => b.id.localeCompare(a.id));
        break;
    }
    return list;
  }, [filters, sort, products]);

  const resetFilters = () => {
    setFilters({ ...DEFAULT_FILTERS, priceRange: [0, maxPrice] });
  };

  if (loading) {
    return <div className="min-h-screen flex items-center justify-center">Loading products...</div>;
  }

  return (
    <div className="min-h-screen bg-stone-50 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-8 flex gap-8">
        <aside className="hidden lg:block w-56 shrink-0">
          <div className="sticky top-24">
            <FilterPanel filters={filters} setFilters={setFilters} categories={categories} maxPrice={maxPrice} onReset={resetFilters} />
          </div>
        </aside>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div className="flex items-center gap-2 flex-wrap">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="sm" className="lg:hidden gap-2 border-stone-200 text-stone-700 rounded-xl h-9">
                    <SlidersHorizontal className="w-4 h-4" />
                    Filters
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-72 bg-white p-0 overflow-y-auto">
                  <SheetHeader className="px-6 py-5 border-b border-stone-100">
                    <SheetTitle className="text-sm font-bold uppercase tracking-widest text-stone-900">Filters</SheetTitle>
                  </SheetHeader>
                  <div className="px-6 pt-4">
                    <FilterPanel filters={filters} setFilters={setFilters} categories={categories} maxPrice={maxPrice} onReset={resetFilters} />
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            <div className="flex items-center gap-3 ml-auto">
              <div className="hidden sm:flex border border-stone-200 rounded-xl overflow-hidden">
                <button onClick={() => setView('grid')} className={cn('px-3 py-2 transition-colors', view === 'grid' ? 'bg-stone-900 text-white' : 'text-stone-500 hover:bg-stone-50')}>
                  <Grid3X3 className="w-4 h-4" />
                </button>
                <button onClick={() => setView('list')} className={cn('px-3 py-2 transition-colors', view === 'list' ? 'bg-stone-900 text-white' : 'text-stone-500 hover:bg-stone-50')}>
                  <LayoutList className="w-4 h-4" />
                </button>
              </div>

              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger className="w-44 h-9 text-sm border-stone-200 rounded-xl text-stone-700">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((o) => (
                    <SelectItem key={o.value} value={o.value}>{o.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
              <span className="text-6xl">🔍</span>
              <h3 className="text-lg font-semibold text-stone-800">No results found</h3>
              <p className="text-stone-500 text-sm max-w-xs">Try adjusting your filters to find what you're looking for.</p>
              <Button variant="outline" onClick={resetFilters} className="mt-2 rounded-xl border-stone-200">Clear all filters</Button>
            </div>
          ) : view === 'grid' ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-4 lg:gap-5">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} view="grid" />
              ))}
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} view="list" />
              ))}
            </div>
          )}

          {filtered.length > 0 && (
            <div className="flex justify-center mt-12">
              <Button variant="outline" className="px-10 h-11 rounded-xl border-stone-200 text-stone-700 text-sm tracking-wide">
                Load More
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}