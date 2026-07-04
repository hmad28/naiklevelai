import { AppShell } from "@/components/app-shell";
import { adminNav } from "@/lib/data";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell nav={adminNav} section="Admin">
      {children}
    </AppShell>
  );
}
