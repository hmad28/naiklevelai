import { PageTitle, Panel, SectionHeader } from "@/components/ui";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageTitle
        title="Pengaturan"
        description="QRIS, kontak admin, brand platform, dan kanal notifikasi."
      />
      <Panel>
        <SectionHeader title="Payment dan brand" description="Perubahan tidak perlu deploy ulang di produksi." />
        <form className="grid gap-4 p-5 md:grid-cols-2">
          {["Nama platform", "Nomor WA admin", "Instagram", "Email notifikasi", "Warna brand", "URL logo"].map(
            (label) => (
              <label key={label} className="grid gap-2 text-sm font-medium text-slate-700">
                {label}
                <input className="h-10 rounded-md border border-slate-200 px-3 outline-none focus:border-emerald-500" />
              </label>
            ),
          )}
        </form>
      </Panel>
    </div>
  );
}
