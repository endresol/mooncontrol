import Link from "next/link";
import { FiHome, FiKey, FiFolder, FiShoppingCart } from "react-icons/fi";

import { getServerSession } from "next-auth";
import { options } from "@/app/api/auth/[...nextauth]/options";
import { getBestListings } from "@/lib/opensea";
import HomeLoginButton from "@/components/HomeLoginButton";
import OpenSeaListingsSection from "@/components/OpenSeaListingsSection";

const OPENSEA_COLLECTION_URL = "https://opensea.io/collection/moon-ape-lab-3d";
const AVATAR_IMAGE_BASE =
  "https://storage.moonapelab.io/static/moonapes3d/images";

const GENESIS_COLLECTION_URL = "https://opensea.io/collection/mal-genesis";
const GENESIS_IMAGE_BASE =
  "https://storage.moonapelab.io/static/moonapes/images";

const buttonClass =
  "block w-full text-center border border-white/[0.14] text-[oklch(0.8_0.01_260)] hover:bg-white/[0.08] hover:text-foreground rounded-full px-5 py-3 font-display font-semibold text-xs tracking-[0.03em] uppercase transition-colors";

const iconWrapClass =
  "w-11 h-11 rounded-lg border border-white/10 bg-white/[0.04] flex items-center justify-center text-brand mb-4";

export default async function Home() {
  const session = await getServerSession(options);
  const isLoggedIn = !!session?.user?.name;
  const [avatarListings, genesisListings] = await Promise.all([
    getBestListings("moon-ape-lab-3d", 8),
    getBestListings("mal-genesis", 8),
  ]);

  return (
    <main className="max-w-[1240px] mx-auto px-8 py-20">
      {/* Hero */}
      <div className="text-center max-w-2xl mx-auto">
        <div className="font-sans font-semibold text-[13px] tracking-[0.08em] text-brand uppercase">
          Welcome to The Studio
        </div>
        <h1 className="font-display font-bold text-4xl md:text-5xl text-foreground mt-3 leading-tight uppercase">
          Your <span className="text-brand">Moon Ape</span> Command Center
        </h1>
        <p className="text-[oklch(0.62_0.01_260)] mt-4">
          Manage your collection, claim staking rewards, and grow your
          holdings — all in one place.
        </p>
      </div>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
        <div className="bg-card/70 border border-border/[0.07] rounded-2xl p-6 flex flex-col">
          <div className={iconWrapClass}>
            <FiHome size={20} />
          </div>
          <div className="font-display font-semibold text-foreground text-lg uppercase">
            Visit <span className="text-brand">Moon Ape Lab</span>
          </div>
          <p className="text-[oklch(0.62_0.01_260)] text-sm mt-2 flex-1">
            Explore the main site — story, roadmap, and community.
          </p>
          <a
            href="https://moonapelab.com"
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} mt-5`}
          >
            Go to homepage
          </a>
        </div>

        <div className="bg-card/70 border border-[oklch(0.7_0.13_200/0.5)] rounded-2xl p-6 flex flex-col">
          {isLoggedIn ? (
            <>
              <div className={iconWrapClass}>
                <FiFolder size={20} />
              </div>
              <div className="font-display font-semibold text-foreground text-lg uppercase">
                View Your <span className="text-brand">Collection</span>
              </div>
              <p className="text-[oklch(0.62_0.01_260)] text-sm mt-2 flex-1">
                Jump back into your avatars, staking rewards, and holdings.
              </p>
              <Link href="/avatars" className={`${buttonClass} mt-5`}>
                View collection
              </Link>
            </>
          ) : (
            <>
              <div className={iconWrapClass}>
                <FiKey size={20} />
              </div>
              <div className="font-display font-semibold text-foreground text-lg uppercase">
                <span className="text-brand">Log In</span>
              </div>
              <p className="text-[oklch(0.62_0.01_260)] text-sm mt-2 flex-1">
                Connect your wallet to view your collection and staking
                rewards.
              </p>
              <div className="mt-5">
                <HomeLoginButton />
              </div>
            </>
          )}
        </div>

        <div className="bg-card/70 border border-border/[0.07] rounded-2xl p-6 flex flex-col">
          <div className={iconWrapClass}>
            <FiShoppingCart size={20} />
          </div>
          <div className="font-display font-semibold text-foreground text-lg uppercase">
            Get an NFT on <span className="text-brand">OpenSea</span>
          </div>
          <p className="text-[oklch(0.62_0.01_260)] text-sm mt-2 flex-1">
            Browse live listings and pick up your first Moon Ape.
          </p>
          <a
            href={OPENSEA_COLLECTION_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={`${buttonClass} mt-5`}
          >
            Browse OpenSea
          </a>
        </div>
      </div>

      {/* Available on OpenSea */}
      <OpenSeaListingsSection
        titlePrefix="Available on"
        titleAccent="OpenSea"
        collectionUrl={OPENSEA_COLLECTION_URL}
        imageBase={AVATAR_IMAGE_BASE}
        namePrefix="3D Avatar"
        listings={avatarListings}
      />
      <OpenSeaListingsSection
        titlePrefix="Genesis on"
        titleAccent="OpenSea"
        collectionUrl={GENESIS_COLLECTION_URL}
        imageBase={GENESIS_IMAGE_BASE}
        namePrefix="Genesis"
        listings={genesisListings}
      />
    </main>
  );
}
