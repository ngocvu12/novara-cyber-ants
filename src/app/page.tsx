import WalletButton from "@/components/WalletButton";

const collectionAddress = "Db9T61CBzmsR3cxMrLoxEyTyQAzjS4aK6jMufaVYNhqt";

const collections = [
  { name: "Emerald King", category: "LEGENDARY", number: "001", image: "001-emerald-king.webp" },
  { name: "Neon Rider", category: "RARE", number: "002", image: "002-neon-rider.webp" },
  { name: "Purple Hacker", category: "EPIC", number: "003", image: "003-purple-hacker.webp" },
  { name: "Cyber Soldier", category: "RARE", number: "004", image: "004-cyber-soldier.webp" },
  { name: "Street Master", category: "RARE", number: "005", image: "005-street-master.webp" },
  { name: "Neon Explorer", category: "EPIC", number: "006", image: "006-neon-explorer.webp" },
  { name: "Shadow Ninja", category: "EPIC", number: "007", image: "007-shadow-ninja.webp" },
  { name: "Ant Explorer", category: "COMMON", number: "008", image: "008-ant-explorer.webp" },
  { name: "Straw Hat", category: "COMMON", number: "009", image: "009-straw-hat.webp" },
  { name: "Royal Guardian", category: "LEGENDARY", number: "010", image: "010-royal-guardian.webp" },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#080b16] text-white">
      <header className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-6">
        <a href="#" className="text-2xl font-black tracking-[0.2em]">
          NOVARA<span className="text-cyan-400">.</span>
        </a>
        <nav className="hidden gap-8 text-sm text-gray-400 md:flex">
          <a href="#collections" className="hover:text-cyan-300">Explore</a>
          <a href="#about" className="hover:text-cyan-300">About</a>
          <a href="#how" className="hover:text-cyan-300">How it works</a>
        </nav>
        <WalletButton />
      </header>

      <section className="relative overflow-hidden px-6 py-24 text-center md:py-36">
        <div className="pointer-events-none absolute left-1/2 top-10 h-80 w-80 -translate-x-1/2 rounded-full bg-blue-600/20 blur-[120px]" />
        <div className="relative mx-auto max-w-4xl">
          <span className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-xs tracking-[0.2em] text-cyan-300">
            SOLANA DIGITAL COLLECTIBLES
          </span>
          <h1 className="mt-10 text-5xl font-black leading-tight md:text-7xl">
            Discover a New
            <br />
            <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              Digital Universe
            </span>
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
            Meet NOVARA Cyber Ants — 10 unique digital characters built on Solana.
            Explore the collection and discover your favorite.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a href="#collections" className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-8 py-4 font-bold hover:scale-105">
              Explore the Collection →
            </a>
            <a href={`https://explorer.solana.com/address/${collectionAddress}?cluster=devnet`} target="_blank" rel="noreferrer" className="rounded-full border border-white/15 px-8 py-4 font-semibold text-gray-200 hover:bg-white/5">
              View on Solana Explorer
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            ["10", "Unique NFTs"],
            ["5%", "Creator Royalty"],
            ["SOLANA", "Devnet Network"],
          ].map(([value, label]) => (
            <div key={label} className="rounded-2xl border border-white/10 bg-[#101626] p-6 text-center">
              <p className="text-3xl font-black text-cyan-300">{value}</p>
              <p className="mt-2 text-sm text-gray-400">{label}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs tracking-[0.3em] text-cyan-400">THE GENESIS COLLECTION</p>
            <h2 className="text-3xl font-bold md:text-4xl">NOVARA Cyber Ants</h2>
            <p className="mt-3 text-gray-400">Ten characters. One digital universe.</p>
          </div>
          <span className="text-sm text-gray-500">10 / 10 MINTED ON DEVNET</span>
        </div>

        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {collections.map((item) => (
            <article key={item.number} className="group overflow-hidden rounded-2xl border border-white/10 bg-[#101626] transition hover:-translate-y-2 hover:border-cyan-400/40">
              <a href={`/nft/${item.number}`} className="block">
                <div className="relative aspect-square overflow-hidden bg-[#151d30]">
                  <img src={`/nft/${item.image}`} alt={item.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
                  <span className="absolute left-4 top-4 rounded-full border border-white/20 bg-black/60 px-3 py-1 text-xs tracking-widest">
                    {item.category}
                  </span>
                  <span className="absolute bottom-4 right-4 rounded-full bg-green-500/90 px-3 py-1 text-xs font-bold text-white">
                    MINTED
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold">{item.name}</h3>
                    <span className="text-xs text-gray-500">#{item.number}</span>
                  </div>
                  <p className="mt-3 text-sm text-gray-400">NOVARA Cyber Ants digital collectible.</p>
                  <span className="mt-6 block w-full rounded-xl border border-cyan-400/30 py-3 text-center text-sm font-semibold transition group-hover:border-cyan-400 group-hover:bg-cyan-400/10 group-hover:text-cyan-300">
                    View NFT Details →
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-white/10 bg-[#0c1120] px-6 py-20 text-center">
        <p className="text-xs tracking-[0.3em] text-cyan-400">OUR VISION</p>
        <h2 className="mt-5 text-3xl font-bold">Create. Discover. Own.</h2>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
          NOVARA explores the intersection of digital art and blockchain technology.
          The Cyber Ants Genesis Collection is our first step into the Solana ecosystem.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4 text-sm">
          <a className="text-cyan-300 underline" href={`https://explorer.solana.com/address/${collectionAddress}?cluster=devnet`} target="_blank" rel="noreferrer">Collection Explorer</a>
          <a className="text-cyan-300 underline" href="https://solana.com" target="_blank" rel="noreferrer">Solana</a>
        </div>
      </section>

      <section id="how" className="mx-auto max-w-7xl px-6 py-20">
        <h2 className="text-center text-3xl font-bold">How It Works</h2>
        <div className="mt-12 grid gap-8 text-center md:grid-cols-3">
          {[
            ["01", "Connect Wallet", "Connect your Solana wallet securely."],
            ["02", "Explore the Art", "Discover all ten Cyber Ant characters."],
            ["03", "Verify Ownership", "View collection activity on Solana Explorer."],
          ].map(([number, title, description]) => (
            <div key={number} className="rounded-2xl border border-white/10 bg-[#101626] p-8">
              <p className="text-4xl font-black text-cyan-400">{number}</p>
              <h3 className="mt-5 text-xl font-bold">{title}</h3>
              <p className="mt-3 text-sm leading-7 text-gray-400">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-sm text-gray-500">
        © 2026 NOVARA. Digital ownership, reimagined.
        <p className="mt-2">Built on Solana Devnet · Creator Royalty 5%</p>
      </footer>
    </main>
  );
}
