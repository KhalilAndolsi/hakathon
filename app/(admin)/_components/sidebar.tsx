"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Boxes,
  BarChart3,
  Settings,
  ChevronRight,
  LogOut,
} from "lucide-react";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

const navItems = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Products",
    href: "/dashboard/products",
    icon: Package,
    sub: [
      { label: "All Products", href: "/dashboard/products" },
      { label: "Add Product", href: "/dashboard/products/new" },
      { label: "Options", href: "/dashboard/products/options" },
    ],
  },
  {
    label: "Orders",
    href: "/dashboard/orders",
    icon: ShoppingCart,
  },
  {
    label: "Settings",
    href: "/dashboard/settings",
    icon: Settings,
  },
];

function AdminNav() {
  const pathname = usePathname();
  const router = useRouter();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (label: string) => {
    setExpandedItems((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  const handleSignOut = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          router.push("/sign-in");
        },
      },
    });
  };

  return (
    <Sidebar>
      <SidebarHeader className="py-6 px-4">
        <h2 className="text-xl font-bold tracking-tight">Eco Admin</h2>
      </SidebarHeader>
      <Separator />
      <SidebarContent className="py-6">
        <SidebarMenu>
          {navItems.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(item.href);
            const isExpanded = expandedItems.includes(item.label);
            const Icon = item.icon;

            return (
              <div key={item.label}>
                {item.sub ? (
                  <>
                    <SidebarMenuItem>
                      <SidebarMenuButton
                        isActive={isActive}
                        onClick={() => toggleExpanded(item.label)}
                        className={`px-4 py-2.5 rounded-lg transition-all ${
                          isActive
                            ? "bg-stone-900 text-white"
                            : "text-stone-700 hover:bg-stone-100"
                        }`}
                      >
                        <div className="flex w-full cursor-pointer items-center justify-between gap-2">
                          <div className="flex items-center gap-3">
                            <Icon className="h-5 w-5 shrink-0" />
                            <span className="font-medium">{item.label}</span>
                          </div>
                          <ChevronRight
                            className={`h-4 w-4 transition-transform ${
                              isExpanded ? "rotate-90" : ""
                            }`}
                          />
                        </div>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    {isExpanded && (
                      <SidebarMenuSub className="ml-0 border-l-2 border-stone-200">
                        {item.sub.map((subItem) => (
                          <SidebarMenuSubItem key={subItem.label}>
                            <SidebarMenuSubButton
                              asChild
                              isActive={pathname === subItem.href}
                              className={`px-4 py-2 ml-4 rounded-lg transition-all ${
                                pathname === subItem.href
                                  ? "bg-stone-900 text-white"
                                  : "text-stone-600 hover:bg-stone-100"
                              }`}
                            >
                              <Link href={subItem.href} className="font-medium">
                                {subItem.label}
                              </Link>
                            </SidebarMenuSubButton>
                          </SidebarMenuSubItem>
                        ))}
                      </SidebarMenuSub>
                    )}
                  </>
                ) : (
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={`px-4 py-2.5 rounded-lg transition-all ${
                        isActive
                          ? "bg-stone-900 text-white"
                          : "text-stone-700 hover:bg-stone-100"
                      }`}
                    >
                      <Link href={item.href} className="flex items-center gap-3">
                        <Icon className="h-5 w-5 shrink-0" />
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                )}
              </div>
            );
          })}
        </SidebarMenu>
      </SidebarContent>
      <Separator />
      <SidebarFooter className="py-6 px-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              onClick={handleSignOut}
              className="w-full px-4 py-2.5 text-stone-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all justify-start gap-3"
            >
              <LogOut className="w-5 h-5 shrink-0" />
              <span className="font-medium">Sign out</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  );
}

export function AdminSidebar({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <AdminNav />
      <main className="flex-1 flex flex-col">
        <SidebarTrigger className="m-4 absolute top-1/2 -translate-y-1/2" />
        {children}
      </main>
    </SidebarProvider>
  );
}
