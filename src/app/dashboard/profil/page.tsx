import { PageTitle, Panel, SectionHeader } from "@/components/ui";

export default function ProfilePage() {
  return (
    <div className="space-y-6">
      <PageTitle title="Profil" description="Data peserta untuk sertifikat dan notifikasi." />
      <Panel>
        <SectionHeader title="Informasi akun" description="Email wajib verified sebelum checkout." />
        <form className="grid gap-4 p-5 md:grid-cols-2">
          {["Nama", "Email", "Nomor WA", "Instagram"].map((label) => (
            <label key={label} className="grid gap-2 text-sm font-medium text-slate-700">
              {label}
              <input className="h-10 rounded-md border border-slate-200 px-3 outline-none focus:border-emerald-500" />
            </label>
          ))}
        </form>
      </Panel>
    </div>
  );
}
