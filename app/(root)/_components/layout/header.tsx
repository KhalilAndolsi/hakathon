"use client";

import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Search,
  ShoppingBag,
  Heart,
  User,
  Menu,
  X,
  ChevronRight,
  Truck,
  RotateCcw,
  Shield,
  Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { useBagStore } from "@/lib/stores/bagStore";
import Link from "next/link";

const NAV_ITEMS = [
  {
    label: "New Arrivals",
    href: "#",
    featured: true,
    children: [
      {
        label: "This Week",
        href: "#",
        description: "Fresh drops every Monday",
      },
      {
        label: "Trending Now",
        href: "#",
        description: "What everyone's buying",
      },
      {
        label: "Editor's Picks",
        href: "#",
        description: "Curated by our team",
      },
      {
        label: "Limited Editions",
        href: "#",
        description: "Before they're gone",
      },
    ],
  },
  {
    label: "Women",
    href: "#",
    children: [
      {
        label: "Clothing",
        href: "#",
        description: "Tops, dresses, bottoms & more",
      },
      { label: "Shoes", href: "#", description: "Heels, flats, sneakers" },
      { label: "Bags", href: "#", description: "Totes, clutches, backpacks" },
      {
        label: "Accessories",
        href: "#",
        description: "Jewelry, scarves, belts",
      },
    ],
  },
  {
    label: "Men",
    href: "#",
    children: [
      {
        label: "Clothing",
        href: "#",
        description: "Shirts, trousers, outerwear",
      },
      {
        label: "Shoes",
        href: "#",
        description: "Sneakers, dress shoes, boots",
      },
      {
        label: "Bags",
        href: "#",
        description: "Backpacks, briefcases, wallets",
      },
      { label: "Accessories", href: "#", description: "Watches, belts, hats" },
    ],
  },
  {
    label: "Sale",
    href: "#",
    sale: true,
  },
];

const CART_ITEMS = [
  {
    id: 1,
    name: "Linen Blazer",
    size: "M",
    price: 189,
    image: "https://placehold.co/56x56/e8e2d9/888?text=👔",
  },
  {
    id: 2,
    name: "Silk Midi Dress",
    size: "S",
    price: 245,
    image: "https://placehold.co/56x56/e8e2d9/888?text=👗",
  },
];

export default function Header() {
  const { data: session } = authClient.useSession();
  const route = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState("");
  const [wishlistCount] = useState(3);
  const [mounted, setMounted] = useState(false);

  const items = useBagStore((state) => state.items);
  const getTotalPrice = useBagStore((state) => state.getTotalPrice);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const cartCount = items.length;
  const cartTotal = getTotalPrice();
  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-stone-900 text-stone-100 text-xs tracking-widest uppercase text-center py-2.5 px-4">
        <span className="flex items-center justify-center gap-2 flex-wrap">
          <Truck className="w-3.5 h-3.5 shrink-0" />
          Free shipping on orders over $150 &nbsp;·&nbsp;
          <RotateCcw className="w-3.5 h-3.5 shrink-0" />
          30-day free returns &nbsp;·&nbsp;
          <Shield className="w-3.5 h-3.5 shrink-0" />
          Secure checkout
        </span>
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b transition-all duration-300",
          scrolled ? "border-stone-200 shadow-sm" : "border-stone-100",
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-[72px] gap-4">
            {/* Mobile Menu */}
            <div className="flex lg:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="text-stone-700 hover:text-stone-900"
                  >
                    <Menu className="w-5 h-5" />
                    <span className="sr-only">Open menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="left" className="w-80 bg-white p-0">
                  <SheetHeader className="px-6 py-5 border-b border-stone-100">
                    <SheetTitle className="text-left text-xl font-bold tracking-tight text-stone-900">
                      Eco
                    </SheetTitle>
                  </SheetHeader>
                  <nav className="flex flex-col py-4">
                    {NAV_ITEMS.map((item) => (
                      <a
                        key={item.label}
                        href={item.href}
                        className={cn(
                          "flex items-center justify-between px-6 py-3.5 text-sm font-medium transition-colors hover:bg-stone-50",
                          item.sale ? "text-rose-600" : "text-stone-800",
                          item.featured && "text-stone-900",
                        )}
                      >
                        <span className="flex items-center gap-2">
                          {item.featured && (
                            <Flame className="w-4 h-4 text-amber-500" />
                          )}
                          {item.label}
                        </span>
                        {item.children && (
                          <ChevronRight className="w-4 h-4 text-stone-400" />
                        )}
                      </a>
                    ))}
                  </nav>
                  <div className="border-t border-stone-100 px-6 py-4 flex flex-col gap-2">
                    {(session?.user as any)?.role === "ADMIN" && (
                      <Button
                        variant="outline"
                        className="w-full justify-start gap-2 text-stone-700"
                        onClick={() => route.push("/dashboard")}
                      >
                        <User className="w-4 h-4" /> Dashboard
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 text-stone-700"
                      onClick={() =>
                        session?.session != null
                          ? authClient.signOut({
                              fetchOptions: {
                                onSuccess: () => {
                                  route.push("/sign-in"); // redirect to login page
                                },
                              },
                            })
                          : route.push("/sign-in")
                      }
                    >
                      {session?.session != null ? (
                        <>
                          <LogOut />
                          Sign out
                        </>
                      ) : (
                        <>
                          <User className="w-4 h-4" />
                          Sign in
                        </>
                      )}
                    </Button>
                    <Button
                      variant="outline"
                      className="w-full justify-start gap-2 text-stone-700"
                    >
                      <Heart className="w-4 h-4" /> Wishlist ({wishlistCount})
                    </Button>
                  </div>
                </SheetContent>
              </Sheet>
            </div>

            {/* Logo */}
            <a
              href="#"
              className="shrink-0 text-xl lg:text-2xl font-bold tracking-[0.2em] text-stone-900 uppercase select-none"
            >
              Eco
            </a>

            {/* Desktop Navigation */}
            <NavigationMenu className="hidden lg:flex">
              <NavigationMenuList className="gap-1">
                {NAV_ITEMS.map((item) =>
                  item.children ? (
                    <NavigationMenuItem key={item.label}>
                      <NavigationMenuTrigger
                        className={cn(
                          "text-sm font-medium tracking-wide bg-transparent hover:bg-stone-50 data-[state=open]:bg-stone-50",
                          item.sale
                            ? "text-rose-600"
                            : "text-stone-700 hover:text-stone-900",
                        )}
                      >
                        {item.featured && (
                          <Flame className="w-3.5 h-3.5 mr-1.5 text-amber-500" />
                        )}
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <div className="grid grid-cols-2 gap-3 p-5 w-[440px]">
                          {item.children.map((child) => (
                            <NavigationMenuLink
                              key={child.label}
                              href={child.href}
                              className="group flex flex-col gap-1 rounded-lg p-3 hover:bg-stone-50 transition-colors"
                            >
                              <span className="text-sm font-semibold text-stone-900 group-hover:text-stone-700">
                                {child.label}
                              </span>
                              <span className="text-xs text-stone-500">
                                {child.description}
                              </span>
                            </NavigationMenuLink>
                          ))}
                        </div>
                      </NavigationMenuContent>
                    </NavigationMenuItem>
                  ) : (
                    <NavigationMenuItem key={item.label}>
                      <NavigationMenuLink
                        href={item.href}
                        className={cn(
                          "px-4 py-2 rounded-md text-sm font-medium tracking-wide transition-colors hover:bg-stone-50",
                          item.sale
                            ? "text-rose-600 hover:text-rose-700 font-semibold"
                            : "text-stone-700 hover:text-stone-900",
                        )}
                      >
                        {item.label}
                        {item.sale && (
                          <Badge className="ml-1.5 bg-rose-100 text-rose-600 text-[10px] px-1.5 py-0 border-0">
                            Hot
                          </Badge>
                        )}
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  ),
                )}
              </NavigationMenuList>
            </NavigationMenu>

            {/* Right Actions */}
            <div className="flex items-center gap-1">
              {/* Search */}
              <div className="relative">
                {searchOpen ? (
                  <div className="flex items-center gap-2 animate-in fade-in slide-in-from-right-4 duration-200">
                    <Input
                      autoFocus
                      placeholder="Search products…"
                      value={searchValue}
                      onChange={(e) => setSearchValue(e.target.value)}
                      className="w-44 lg:w-64 h-9 text-sm border-stone-200 focus-visible:ring-stone-400"
                    />
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={() => {
                        setSearchOpen(false);
                        setSearchValue("");
                      }}
                      className="text-stone-500 hover:text-stone-900 shrink-0"
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                ) : (
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setSearchOpen(true)}
                    className="text-stone-600 hover:text-stone-900"
                  >
                    <Search className="w-5 h-5" />
                    <span className="sr-only">Search</span>
                  </Button>
                )}
              </div>

              {/* Wishlist */}
              <Button
                variant="ghost"
                size="icon"
                className="relative hidden sm:flex text-stone-600 hover:text-stone-900"
              >
                <Heart className="w-5 h-5" />
                {wishlistCount > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
                )}
                <span className="sr-only">Wishlist</span>
              </Button>

              {/* Account */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hidden sm:flex text-stone-600 hover:text-stone-900"
                  >
                    <User className="w-5 h-5" />
                    <span className="sr-only">Account</span>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-52">
                  <DropdownMenuLabel className="text-xs text-stone-500 font-normal">
                    My Account
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {(session?.user as any)?.role === 'ADMIN' && (
                    <>
                      <DropdownMenuItem onClick={() => route.push('/dashboard')}>
                        Dashboard
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                    </>
                  )}
                  {session?.session != null ? (
                    <DropdownMenuItem
                      onClick={() =>
                        authClient.signOut({
                          fetchOptions: {
                            onSuccess: () => {
                              route.push("/sign-in"); // redirect to login page
                            },
                          },
                        })
                      }
                    >
                      Sign out
                    </DropdownMenuItem>
                  ) : (
                    <DropdownMenuItem onClick={() => route.push("/sign-in")}>
                      Sign in
                    </DropdownMenuItem>
                  )}
                  <DropdownMenuItem>Create account</DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem>Orders</DropdownMenuItem>
                  <DropdownMenuItem>Wishlist</DropdownMenuItem>
                  <DropdownMenuItem>Settings</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Cart */}
              <Sheet>
                <SheetTrigger asChild>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="relative text-stone-600 hover:text-stone-900"
                  >
                    <ShoppingBag className="w-5 h-5" />
                    {cartCount > 0 && (
                      <Badge className="absolute -top-0.5 -right-0.5 w-5 h-5 p-0 flex items-center justify-center text-[10px] bg-stone-900 text-white border-0 rounded-full">
                        {cartCount}
                      </Badge>
                    )}
                    <span className="sr-only">Cart</span>
                  </Button>
                </SheetTrigger>
                <SheetContent
                  side="right"
                  className="w-full sm:w-[400px] bg-white flex flex-col p-0"
                >
                  <SheetHeader className="px-6 py-5 border-b border-stone-100">
                    <SheetTitle className="text-base font-semibold text-stone-900 flex items-center justify-between">
                      Your Bag
                      <Badge
                        variant="secondary"
                        className="text-xs font-normal"
                      >
                        {cartCount} items
                      </Badge>
                    </SheetTitle>
                  </SheetHeader>

                  {/* Cart Items */}
                  <div className="flex-1 overflow-auto py-4 px-6 flex flex-col gap-4">
                    {mounted && items.length === 0 ? (
                      <div className="flex flex-col items-center justify-center py-8 text-center">
                        <ShoppingBag className="w-12 h-12 text-stone-300 mb-2" />
                        <p className="text-sm text-stone-600">Your bag is empty</p>
                      </div>
                    ) : (
                      items.map((item) => (
                        <div key={item.id} className="flex gap-4 items-start">
                          <div className="w-14 h-14 rounded-lg bg-stone-100 flex items-center justify-center text-2xl shrink-0 overflow-hidden">
                            {item.imageUrl ? (
                              <img
                                src={item.imageUrl}
                                alt={item.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span>📦</span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium text-stone-900 truncate">
                              {item.name}
                            </p>
                            <p className="text-xs text-stone-500 mt-0.5">
                              Qty: {item.quantity}
                            </p>
                            <p className="text-sm font-semibold text-stone-900 mt-1.5">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>

                  {/* Cart Footer */}
                  {mounted && items.length > 0 && (
                    <div className="border-t border-stone-100 px-6 py-5 flex flex-col gap-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-stone-600">Subtotal</span>
                        <span className="font-semibold text-stone-900">
                          ${cartTotal.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-400 text-center">
                        Shipping & taxes calculated at checkout
                      </p>
                      <Link href="/checkout" className="w-full">
                        <Button className="w-full bg-stone-900 hover:bg-stone-800 text-white text-sm tracking-wide h-11 rounded-xl">
                          Checkout — ${cartTotal.toFixed(2)}
                        </Button>
                      </Link>
                      <Link href="/bag" className="w-full">
                        <Button
                          variant="outline"
                          className="w-full text-sm text-stone-700 h-10 rounded-xl"
                        >
                          View Full Bag
                        </Button>
                      </Link>
                    </div>
                  )}
                </SheetContent>
              </Sheet>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}
