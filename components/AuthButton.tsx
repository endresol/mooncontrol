"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function AuthButton() {
  const { data: session, status } = useSession();

  if (status === "loading") {
    return null;
  }

  if (!session) {
    return <ConnectButton label="Login" showBalance={false} />;
  }

  return (
    <Link href="/api/auth/signout?callbackUrl=/">
      <span className="inline-block min-w-32 text-center rounded-full border border-white/10 bg-white/[0.04] px-5 py-2.5 font-display font-semibold text-[13px] tracking-[0.03em] uppercase text-[oklch(0.75_0.01_260)] hover:bg-white/[0.08] hover:text-foreground transition-colors">
        Logout
      </span>
    </Link>
  );
}
