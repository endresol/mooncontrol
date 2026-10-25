import { FiKey } from "react-icons/fi";
import HomeLoginButton from "@/components/HomeLoginButton";
import RefreshOnLogin from "@/components/RefreshOnLogin";

type props = {
  message?: string;
};

export default function LoginRequired({
  message = "Connect your wallet to view this page.",
}: props) {
  return (
    <div className="max-w-[1240px] mx-auto px-8 py-20 flex justify-center">
      <RefreshOnLogin />
      <div className="w-full max-w-sm bg-card/70 border border-[oklch(0.7_0.13_200/0.5)] rounded-2xl p-6 flex flex-col">
        <div className="w-11 h-11 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center text-brand mb-4">
          <FiKey size={20} />
        </div>
        <div className="font-display font-semibold text-foreground text-lg uppercase">
          <span className="text-brand">Log In</span>
        </div>
        <p className="text-[oklch(0.62_0.01_260)] text-sm mt-2">{message}</p>
        <div className="mt-5">
          <HomeLoginButton />
        </div>
      </div>
    </div>
  );
}
