import { AppShell } from "@/components/app-shell";
import { studentNav } from "@/lib/data";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell nav={studentNav} section="Student">
      {children}
    </AppShell>
  );
}
