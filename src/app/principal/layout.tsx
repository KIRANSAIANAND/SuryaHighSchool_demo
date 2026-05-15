import { DashboardLayout } from "@/components/layout/dashboard-layout";

export default function PrincipalLayout({ children }: { children: React.ReactNode }) {
  return <DashboardLayout role="principal">{children}</DashboardLayout>;
}
