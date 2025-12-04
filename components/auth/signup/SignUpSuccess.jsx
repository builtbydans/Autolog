"use client";

import { useEffect } from "react";
import { Loader2, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SignUpSuccess() {
  const router = useRouter();

  useEffect(() => {
    localStorage.setItem("signup-created", "yes");

    const timeout = setTimeout(() => {
      router.push("/login");
    }, 2000);

    return () => clearTimeout(timeout);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
      <CheckCircle className="size-12 text-green-500" />

      <h2 className="text-xl font-semibold">Account Created!</h2>

      <p className="text-muted-foreground">Redirecting you to login…</p>

      <Loader2 className="size-6 animate-spin text-muted-foreground" />
    </div>
  );
}
