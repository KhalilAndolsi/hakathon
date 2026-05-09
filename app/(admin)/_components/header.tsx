"use client";

import { Search, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { authClient } from "@/lib/auth-client";
import { usePathname } from "next/navigation";

const breadcrumbMap: Record<string, string[]> = {
  "/dashboard": ["Dashboard"],
  "/dashboard/products": ["Dashboard", "Products"],
  "/dashboard/orders": ["Dashboard", "Orders"],
  "/dashboard/users": ["Dashboard", "Users"],
  "/dashboard/settings": ["Dashboard", "Settings"],
};

export function DashboardHeader() {
  const { data: session } = authClient.useSession();
  const pathname = usePathname();

  const breadcrumbs = breadcrumbMap[pathname] || ["Dashboard"];
  const user = session?.user as any;
  const userInitials =
    user?.name
      ?.split(" ")
      .map((n: string) => n[0])
      .join("")
      .toUpperCase() || "AD";

  return (
    <header className="border-b border-stone-200 bg-white px-6 py-5 sticky top-0 z-10 flex items-center justify-between">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
        <Input
          placeholder="Search products, orders, users..."
          className="pl-10 bg-stone-100 border-0 focus-visible:ring-stone-400"
        />
      </div>
      <div className="flex items-center gap-3 bg-stone-50 px-4 py-2.5 rounded-lg">
        <Avatar className="h-8 w-8">
          <AvatarImage src="" />
          <AvatarFallback className="bg-stone-900 text-white text-xs font-bold">
            {userInitials}
          </AvatarFallback>
        </Avatar>
        <div className="flex flex-col">
          <p className="text-sm font-medium text-stone-900">
            {user?.name || "Admin"}
          </p>
          <p className="text-xs text-stone-500">
            {user?.email || "admin@example.com"}
          </p>
        </div>
      </div>
    </header>
  );
}
