"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import AuthButton from "@/components/AuthButton";

const menuLinks = [
  {
    href: "/",
    label: "Enter",
  },
  {
    href: "/avatars",
    label: "3D MAL",
  },
  {
    href: "/genesis",
    label: "Genesis",
  },
  {
    href: "/staking",
    label: "Staking",
  },
  {
    href: "/resources",
    label: "Resources",
  },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 backdrop-blur-md bg-[oklch(0.14_0.02_260/0.65)] border-b border-white/[0.06]">
      <div className="max-w-[1240px] mx-auto px-8 py-[18px] flex items-center justify-between gap-6">
        <a
          href="https://moonapelab.com"
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 shrink-0"
        >
          <span className="font-brand text-2xl tracking-[0.04em] text-foreground leading-none transition-colors group-hover:text-brand">
            MOON APE LAB
          </span>
          <Image
            src="/logo-ape.png"
            alt="Moon Ape Lab"
            width={32}
            height={32}
            className="w-8 h-8"
          />
        </a>
        <div className="flex items-center gap-3">
          <nav>
            <ul className="flex flex-wrap gap-2">
              {menuLinks.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className={`inline-block rounded-full px-5 py-2.5 font-display font-semibold text-[13px] tracking-[0.03em] uppercase transition-colors border ${
                        isActive
                          ? "border-[oklch(0.7_0.13_200/0.6)] bg-[oklch(0.7_0.13_200/0.14)] text-[oklch(0.9_0.05_200)]"
                          : "border-white/10 bg-white/[0.04] text-[oklch(0.75_0.01_260)] hover:bg-white/[0.08] hover:text-foreground"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <AuthButton />
        </div>
      </div>
    </header>
  );
}
