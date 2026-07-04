import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Badge, Panel } from "@/components/ui";

export default async function VerifyCertificatePage({ params }: PageProps<"/verify/[code]">) {
  const { code } = await params;

  return (
    <main className="grid min-h-screen place-items-center bg-slate-50 px-4">
      <Panel className="w-full max-w-lg p-6 text-center">
        <CheckCircle2 aria-hidden className="mx-auto text-emerald-700" size={42} />
        <h1 className="mt-4 text-2xl font-semibold text-slate-950">Sertifikat valid</h1>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Kode verifikasi <span className="font-mono font-semibold">{code}</span> terdaftar untuk
          peserta NaikLevel AI.
        </p>
        <div className="mt-5">
          <Badge tone="emerald">Sumber kebenaran publik</Badge>
        </div>
        <Link href="/" className="mt-6 inline-flex text-sm font-semibold text-slate-950">
          Kembali ke katalog
        </Link>
      </Panel>
    </main>
  );
}
