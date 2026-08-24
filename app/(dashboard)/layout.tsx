//layout.tsx
import DashboardLayout from "@/components/layout/dashboard/dashboard-layout";

export default async function Layout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return <DashboardLayout>{children}</DashboardLayout>;
}
