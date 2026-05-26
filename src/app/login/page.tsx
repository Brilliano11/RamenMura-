import { Suspense } from "react";

import { LoginScreen } from "@/features/auth/components/LoginScreen";

export const metadata = {
  title: "Login Staff & Admin | RamenMura",
};

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <main className="grid min-h-screen place-items-center bg-zinc-950 text-white">
          <p className="text-sm font-black uppercase tracking-[0.2em] text-red-200">
            Memuat login RamenMura...
          </p>
        </main>
      }
    >
      <LoginScreen />
    </Suspense>
  );
}
