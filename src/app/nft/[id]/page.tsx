import Link from "next/link";
import { notFound } from "next/navigation";

export const instant = false;

const collectionAddress = "Db9T61CBzmsR3cxMrLoxEyTyQAzjS4aK6jMufaVYNhqt";

const nftItems: Record<string, {
  name: string;
  category: string;
  image: string;
  description: string;
}> = {
  "001": { name: "Emerald King", category: "LEGENDARY", image: "001-emerald-king.webp", description: "The legendary ruler of the Cyber Ant universe." },
  "002": { name: "Neon Rider", category: "RARE", image: "002-neon-rider.webp", description: "A futuristic rider exploring the neon city." },
  "003": { name: "Purple Hacker", category: "EPIC", image: "003-purple-hacker.webp", description: "A mysterious hacker controlling the digital world." },
  "004": { name: "Cyber Soldier", category: "RARE", image: "004-cyber-soldier.webp", description: "An elite cyber soldier built for the future." },
  "005": { name: "Street Master", category: "RARE", image: "005-street-master.webp", description: "A street legend from the neon underground." },
  "006": { name: "Neon Explorer", category: "EPIC", image: "006-neon-explorer.webp", description: "An explorer searching for new digital worlds." },
  "007": { name: "Shadow Ninja", category: "EPIC", image: "007-shadow-ninja.webp", description: "A silent warrior of the cyber shadows." },
  "008": { name: "Ant Explorer", category: "COMMON", image: "008-ant-explorer.webp", description: "A curious adventurer in the digital universe." },
  "009": { name: "Straw Hat", category: "COMMON", image: "009-straw-hat.webp", description: "A unique traveler with an iconic style." },
  "010": { name: "Royal Guardian", category: "LEGENDARY", image: "010-royal-guardian.webp", description: "The ultimate guardian of the Cyber Ant kingdom." },
};

export default async function NFTDetail({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const nft = nftItems[id];

  if (!nft) notFound();

  return (
    <main className="min-h-screen bg-[#080b16] px-6 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <Link href="/#collections" className="text-sm text-cyan-400 hover:text-white">
          ← Back to NOVARA Collection
        </Link>

        <div className="mt-10 grid gap-10 md:grid-cols-2">
          <img src={`/nft/${nft.image}`} alt={nft.name} className="w-full rounded-2xl border border-white/10" />

          <div className="flex flex-col justify-center">
            <p className="text-sm tracking-widest text-cyan-400">NOVARA CYBER ANTS</p>
            <h1 className="mt-4 text-4xl font-bold">{nft.name}</h1>
            <p className="mt-3 text-gray-400">NFT #{id}</p>
            <span className="mt-6 w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-300">
              {nft.category}
            </span>
            <p className="mt-8 leading-8 text-gray-300">{nft.description}</p>

            <div className="mt-8 rounded-xl border border-white/10 bg-[#101626] p-5">
              <p className="text-sm text-gray-400">Blockchain</p>
              <p className="mt-2 font-semibold">Solana Devnet</p>

              <p className="mt-5 text-sm text-gray-400">Collection</p>
              <p className="mt-2 font-semibold">NOVARA Cyber Ants</p>

              <p className="mt-5 text-sm text-gray-400">Mint Status</p>
              <p className="mt-2 font-semibold text-green-400">Minted Successfully</p>

              <p className="mt-5 text-sm text-gray-400">Creator Royalty</p>
              <p className="mt-2 font-semibold text-cyan-300">5%</p>
            </div>

            <a
              href={`https://explorer.solana.com/address/${collectionAddress}?cluster=devnet`}
              target="_blank"
              rel="noreferrer"
              className="mt-6 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-6 py-4 text-center font-bold hover:opacity-90"
            >
              View Collection on Solana Explorer ↗
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
