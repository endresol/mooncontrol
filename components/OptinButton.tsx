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
      className="uppercase font-display font-bold text-[13px] tracking-[0.03em] text-[oklch(0.12_0.01_260)] px-7 py-3 rounded-full bg-gradient-to-br from-[oklch(0.7_0.13_200)] to-[oklch(0.65_0.16_300)] disabled:opacity-50"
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
