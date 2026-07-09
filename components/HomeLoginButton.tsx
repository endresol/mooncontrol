"use client";

import { ConnectButton } from "@rainbow-me/rainbowkit";

export default function HomeLoginButton() {
  return (
    <ConnectButton.Custom>
      {({ openConnectModal, mounted }) => (
        <button
          onClick={openConnectModal}
          disabled={!mounted}
          type="button"
          className="w-full text-center border border-white/[0.14] text-[oklch(0.8_0.01_260)] hover:bg-white/[0.08] hover:text-foreground rounded-full px-5 py-3 font-display font-semibold text-xs tracking-[0.03em] uppercase transition-colors disabled:opacity-50"
        >
          Log In
        </button>
      )}
    </ConnectButton.Custom>
  );
}
