"use client";

import React from "react";

import { claimStakingReward } from "@/app/staking/server_actions";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="border border-brand bg-brand text-[oklch(0.12_0.01_260)] hover:brightness-110 rounded-full px-5 py-2.5 font-display font-semibold text-xs tracking-[0.03em] uppercase transition disabled:opacity-50"
      aria-disabled={pending}
    >
      Claim
    </button>
  );
}

type props = {
  wallet: string | undefined | null;
  size?: "small" | "medium" | "large";
};

export default function ClaimButton(props: props) {
  const [state, formAction] = useActionState(claimStakingReward, { success: true });

  return (
    <form action={formAction}>
      <input type="hidden" name="wallet" value={props.wallet ?? ""} />
      <SubmitButton />
    </form>
  );
}
