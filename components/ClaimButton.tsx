"use client";

import React from "react";
import { buttonVariants } from "@/components/ui/button";
import Link from "next/link";

import { claimStakingReward } from "@/app/staking/server_actions";
import { useFormStatus } from "react-dom";
import { useActionState } from "react";

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      className="uppercase text-s border-2 border-bison-200 text-bison-300 rounded-xl py-1 px-2 hover:bg-bison-200 hover:text-bison-500"
      aria-disabled={pending}
    >
      Claim
    </button>
  );
}

type props = {
  wallet: string | undefined | null;
  holdingMonth: string;
  size?: "small" | "medium" | "large";
};

export default function ClaimButton(props: props) {
  const [state, formAction] = useActionState(claimStakingReward, { success: true });

  return (
    <form action={formAction}>
      <input type="hidden" name="wallet" value={props.wallet ?? ""} />
      <input type="hidden" name="holdingMonth" value={props.holdingMonth} />
      <SubmitButton />
    </form>
  );
}
