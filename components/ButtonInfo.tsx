"use client";
import { useState } from "react";

export default function ButtonInfo() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <span
        className="border border-white/[0.14] text-[oklch(0.8_0.01_260)] hover:bg-white/[0.08] hover:text-foreground rounded-full px-5 py-2.5 font-display font-semibold text-xs tracking-[0.03em] uppercase text-center cursor-pointer transition-colors"
        onClick={() => setShowPopup(true)}
      >
        How it works
      </span>
      {showPopup && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-[oklch(0.10_0.015_260/0.6)] z-[100]"
          onClick={() => setShowPopup(false)}
        >
          <div className="bg-card/95 border border-border/[0.07] backdrop-blur-sm p-4 rounded-2xl w-3/5 flex flex-col items-center justify-center overflow-hidden">
            <img
              src="/moon_ape_staking_infographic.png"
              alt="Popup Image"
              className="w-full h-full object-contain rounded-xl"
            />
            <button
              className="mt-4 px-5 py-2.5 border border-white/[0.14] text-[oklch(0.8_0.01_260)] hover:bg-white/[0.08] hover:text-foreground rounded-full font-display font-semibold text-xs tracking-[0.03em] uppercase transition-colors"
              onClick={() => setShowPopup(false)}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  );
}
