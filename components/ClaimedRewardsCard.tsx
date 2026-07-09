"use client";

import React, { useState } from "react";
import type { Rewards } from "@/lib/staking";

interface ClaimedRewardsCardProps {
  claimed: Rewards[];
}

const fmt = (n: number) => (n / 100).toFixed(2);

const ClaimedRewardsCard: React.FC<ClaimedRewardsCardProps> = ({
  claimed,
}) => {
  const [showAll, setShowAll] = useState(false);
  const visibleRows = showAll ? claimed : claimed.slice(0, 4);

  const totals = claimed.reduce(
    (acc, c) => ({
      genesis: acc.genesis + c.genesis,
      avatar: acc.avatar + c.avatar,
      matchbonus: acc.matchbonus + c.matchbonus,
      mutant: acc.mutant + c.mutant,
      total: acc.total + c.total,
    }),
    { genesis: 0, avatar: 0, matchbonus: 0, mutant: 0, total: 0 }
  );

  return (
    <div className="bg-card/70 border border-border/[0.07] rounded-2xl px-7 py-6">
      <div className="flex items-center justify-between flex-wrap gap-3 mb-3">
        <div className="font-sans font-semibold text-[13px] tracking-[0.06em] text-brand uppercase">
          Step 3 · Claimed Earnings
        </div>
        {claimed.length > 4 && (
          <button
            onClick={() => setShowAll((s) => !s)}
            className="border border-white/10 text-[oklch(0.7_0.01_260)] hover:text-foreground hover:bg-white/[0.08] text-[11px] font-display font-semibold tracking-[0.03em] rounded-full px-4 py-2 transition-colors uppercase"
          >
            {showAll ? "Show Less" : "Show All"}
          </button>
        )}
      </div>

      {claimed.length > 0 ? (
        <div>
          <div className="grid grid-cols-6 gap-3 px-1 py-2 text-[11px] tracking-[0.04em] text-[oklch(0.5_0.01_260)] font-semibold border-t border-white/[0.06]"
            style={{ gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 1.2fr" }}
          >
            <div>PERIOD</div>
            <div>2Ds</div>
            <div>3Ds</div>
            <div>PAIRS</div>
            <div>MUTANTS</div>
            <div>TOTAL $MAD</div>
          </div>
          {visibleRows.map((claim, index) => (
            <div
              className="grid gap-3 px-1 py-2.5 text-[13px] border-t border-white/[0.05]"
              style={{ gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 1.2fr" }}
              key={index}
            >
              <div className="text-[oklch(0.85_0.005_260)] font-medium">
                {claim.holdingMonth}
              </div>
              <div className="text-[oklch(0.65_0.01_260)]">
                {fmt(claim.genesis)}
              </div>
              <div className="text-[oklch(0.65_0.01_260)]">
                {fmt(claim.avatar)}
              </div>
              <div className="text-[oklch(0.65_0.01_260)]">
                {fmt(claim.matchbonus)}
              </div>
              <div className="text-[oklch(0.65_0.01_260)]">
                {fmt(claim.mutant)}
              </div>
              <div className="text-[oklch(0.96_0.005_260)] font-semibold">
                {fmt(claim.total)}
              </div>
            </div>
          ))}
          <div
            className="grid gap-3 px-1 pt-3 text-[13px] border-t border-white/[0.08] font-display font-semibold text-foreground"
            style={{ gridTemplateColumns: "1fr 1fr 1fr 1fr 1fr 1.2fr" }}
          >
            <div>Total</div>
            <div>{fmt(totals.genesis)}</div>
            <div>{fmt(totals.avatar)}</div>
            <div>{fmt(totals.matchbonus)}</div>
            <div>{fmt(totals.mutant)}</div>
            <div>{fmt(totals.total)}</div>
          </div>
        </div>
      ) : (
        <p className="text-[oklch(0.62_0.01_260)] text-sm">
          No claimed rewards
        </p>
      )}
    </div>
  );
};

export default ClaimedRewardsCard;
