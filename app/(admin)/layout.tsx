import { AdminSidebar } from "./_components/sidebar";
import { DashboardHeader } from "./_components/header";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <AdminSidebar>
      <DashboardHeader />
      <main className="flex-1 overflow-auto p-6 bg-stone-50">
        {children}
      </main>
    </AdminSidebar>
  );
}
