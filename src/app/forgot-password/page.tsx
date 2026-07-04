import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export default function ForgotPasswordPage() {
  return (
    <AuthForm
      title="Reset password"
      description="Masukkan email untuk menerima token reset password."
      actionLabel="Kirim link reset"
      emailOnly
      footer={
        <Link href="/login" className="font-black text-[#f3ff37]">
          Kembali ke login
        </Link>
      }
    />
  );
}
