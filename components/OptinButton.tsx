"use client";

import React from "react";

import { optinStaking } from "@/app/staking/server_actions";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button
      type="submit"
      className="border border-white/[0.14] text-[oklch(0.8_0.01_260)] hover:bg-white/[0.08] hover:text-foreground rounded-full px-5 py-2.5 font-display font-semibold text-xs tracking-[0.03em] uppercase transition-colors disabled:opacity-50"
      aria-disabled={pending}
    >
      Stake Now
    </button>
  );
}

type props = {
  wallet: string | undefined | null;
};

export default function OptinButton(props: props) {
  const [state, formAction] = useActionState(optinStaking, { success: true });

  return (
    <form action={formAction}>
      <input type="hidden" name="wallet" value={props.wallet ?? ""} />
      <SubmitButton />
    </form>
  );
}
