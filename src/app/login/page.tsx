import Link from "next/link";
import { AuthForm } from "@/components/auth-form";

export default function LoginPage() {
  return (
    <AuthForm
      title="Login"
      description="Masuk untuk melihat kelas, status pembayaran, dan progress belajar."
      actionLabel="Masuk"
      footer={
        <>
          Belum punya akun?{" "}
          <Link href="/register" className="font-black text-[#f3ff37]">
            Register
          </Link>
        </>
      }
    />
  );
}
