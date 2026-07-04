import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export default function RegisterPage() {
  return (
    <AuthForm
      title="Register"
      description="Buat akun sebelum checkout agar email dan status pembayaran bisa diverifikasi."
      actionLabel="Buat akun"
      showName
      footer={
        <>
          Sudah punya akun?{" "}
          <Link href="/login" className="font-black text-[#f3ff37]">
            Login
          </Link>
        </>
      }
    />
  );
}
