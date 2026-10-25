import React from "react";
import OptinButton from "@/components/OptinButton";
import ClaimButton from "@/components/ClaimButton";
import ButtonInfo from "@/components/ButtonInfo";
import ClaimedRewardsCard from "@/components/ClaimedRewardsCard";

import {
  getClaimableRewards,
  getClaimedRewards,
  isStaker,
  Rewards as Rewards,
} from "@/lib/staking";

import { getServerSession } from "next-auth";
import { options } from "../api/auth/[...nextauth]/options";
import LoginRequired from "@/components/LoginRequired";

export default async function Staking() {
  const session = await getServerSession(options);

  const wallet = session?.user?.name;

  if (!wallet) {
    return <LoginRequired message="Connect your wallet to opt in and claim staking rewards." />;
  }

  const staker = await isStaker(wallet ?? "");

  const rewards: Rewards[] = await getClaimableRewards(wallet ?? "");
  const claimed: Rewards[] = await getClaimedRewards(wallet ?? "");

  const unclaimedTotal = (
    rewards.reduce((sum, r) => sum + r.total, 0) / 100
  ).toFixed(2);

  return (
    <div className="max-w-[1240px] mx-auto px-8 py-12 flex flex-col gap-5">
      <div className="font-display font-bold text-[28px] tracking-[-0.01em] text-brand uppercase">
        Staking
      </div>

      {/* Step 1 */}
      <div className="bg-card/70 border border-border/[0.07] rounded-2xl px-7 py-6 flex items-center justify-between flex-wrap gap-4">
        <div>
          <div className="font-sans font-semibold text-[13px] tracking-[0.06em] text-brand uppercase">
            Step 1 · Opt-in
          </div>
          {!staker ? (
            <div className="pt-3">
              <OptinButton wallet={wallet} />
            </div>
          ) : (
            <p className="text-[15px] text-[oklch(0.85_0.005_260)] mt-1.5">
              Congratulations — you&rsquo;re all set!
            </p>
          )}
        </div>
        <ButtonInfo />
      </div>

      {/* Step 2 */}
      <div className="bg-card/70 border border-border/[0.07] rounded-2xl px-7 py-6">
        <div className="flex items-center justify-between flex-wrap gap-4 mb-5">
          <div>
            <div className="font-sans font-semibold text-[13px] tracking-[0.06em] text-brand uppercase">
              Step 2 · Unclaimed Earnings
            </div>
            <div className="font-display text-[34px] font-bold mt-2 text-foreground">
              {unclaimedTotal}{" "}
              <span className="text-base text-[oklch(0.6_0.01_260)] font-medium">
                $MAD
              </span>
            </div>
          </div>
          <ClaimButton wallet={wallet} />
        </div>

        {rewards.length > 0 ? (
          <div>
            <div className="grid grid-cols-6 gap-3 px-1 py-2 text-[11px] tracking-[0.04em] text-[oklch(0.5_0.01_260)] font-semibold border-t border-white/[0.06]">
              <div>PERIOD</div>
              <div>2Ds</div>
              <div>3Ds</div>
              <div>PAIRS</div>
              <div>MUTANTS</div>
              <div>STATUS</div>
            </div>
            {rewards.map((reward, index) => {
              const isActive = new Date(reward.expiry) > new Date();
              return (
                <div
                  className="grid grid-cols-6 gap-3 px-1 py-2.5 text-[13px] border-t border-white/[0.05]"
                  key={index}
                >
                  <div className="text-[oklch(0.85_0.005_260)] font-medium">
                    {reward.holdingMonth}
                  </div>
                  <div className="text-[oklch(0.65_0.01_260)]">
                    {(reward.genesis / 100).toFixed(2)}
                  </div>
                  <div className="text-[oklch(0.65_0.01_260)]">
                    {(reward.avatar / 100).toFixed(2)}
                  </div>
                  <div className="text-[oklch(0.65_0.01_260)]">
                    {(reward.matchbonus / 100).toFixed(2)}
                  </div>
                  <div className="text-[oklch(0.65_0.01_260)]">
                    {(reward.mutant / 100).toFixed(2)}
                  </div>
                  <div
                    className="text-[11px] tracking-[0.04em] font-semibold self-center"
                    style={{
                      color: isActive
                        ? "oklch(0.75 0.14 150)"
                        : "oklch(0.55 0.01 260)",
                    }}
                  >
                    {isActive ? "ACTIVE" : "EXPIRED"}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <span className="text-[oklch(0.62_0.01_260)] text-sm">
            No unclaimed rewards
          </span>
        )}
      </div>

      {/* Step 3 */}
      <ClaimedRewardsCard claimed={claimed} />
    </div>
  );
}
