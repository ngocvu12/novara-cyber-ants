"use client";

import { useState } from "react";
import { create, fetchCollection, addCollectionPlugin, ruleSet } from "@metaplex-foundation/mpl-core";
import { generateSigner, publicKey } from "@metaplex-foundation/umi";
import { createNovaraUmi } from "@/lib/umi";
import type { PublicKey, Transaction, VersionedTransaction } from "@solana/web3.js";

type PhantomTransaction = Transaction | VersionedTransaction;

type PhantomProvider = {
  isPhantom?: boolean;
  publicKey?: PublicKey;
  connect: () => Promise<{ publicKey: PublicKey }>;
  disconnect: () => Promise<void>;
  signTransaction: <T extends PhantomTransaction>(transaction: T) => Promise<T>;
  signAllTransactions?: <T extends PhantomTransaction>(transactions: T[]) => Promise<T[]>;
};

declare global {
  interface Window {
    phantom?: { solana?: PhantomProvider };
    solana?: PhantomProvider;
  }
}

const DEVNET_RPC = "https://api.devnet.solana.com";
const COLLECTION_ADDRESS = publicKey(
  "Db9T61CBzmsR3cxMrLoxEyTyQAzjS4aK6jMufaVYNhqt"
);

const NFTs = [
  { name: "NOVARA Cyber Ants #001 - Emerald King", uri: "ipfs://bafkreigtkjxlwmwjtmkbxvnibvg5bcuzjizo6u33zqdajjrsnwglc4h5ti" },
  { name: "NOVARA Cyber Ants #002 - Neon Rider", uri: "ipfs://bafkreia332ftujexpo37mhhpe7mb2reieib7sw2oiuq3rpwcaezohdgnx4" },
  { name: "NOVARA Cyber Ants #003 - Purple Hacker", uri: "ipfs://bafkreicu6po6xlk5jgw4va7yhw3xob2s77g4fbklfuq6np7ft26rkk6kwu" },
  { name: "NOVARA Cyber Ants #004 - Cyber Soldier", uri: "ipfs://bafkreigm6kputnir6cl6ib23rm33djlej7ihmlaq4bze5uxm5vwvru4nwm" },
  { name: "NOVARA Cyber Ants #005 - Street Master", uri: "ipfs://bafkreih3r3iytm5doifvfsotzqfluioxwme6uqnnwjsye3vknfyrlwqvku" },
  { name: "NOVARA Cyber Ants #006 - Neon Explorer", uri: "ipfs://bafkreigzme7t4ldtl6ueijnqzejt3nnrym72lfgozjbgkebddwlwhbpaui" },
  { name: "NOVARA Cyber Ants #007 - Shadow Ninja", uri: "ipfs://bafkreid6rcmr5lfjnzrszgljdb6xchlueuo5h62krrayf6t2yl5345u56i" },
  { name: "NOVARA Cyber Ants #008 - Ant Explorer", uri: "ipfs://bafkreic3yzr4adlxher3jfatchg237qv3xv5uil46mv4pdqfvq2r53jez4" },
  { name: "NOVARA Cyber Ants #009 - Straw Hat", uri: "ipfs://bafkreiaf3fcd3hqqjaetync46isb2usxnwc6r64g25p4z752glb6b2lrru" },
  { name: "NOVARA Cyber Ants #010 - Royal Guardian", uri: "ipfs://bafkreif7otdt2sm4anfyxt5qmnwgyhaskdevhqde3ndfhbeobrnhr6zece" },
];

export default function WalletButton() {
  const [address, setAddress] = useState("");
  const [balance, setBalance] = useState<number | null>(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState("");
  const [error, setError] = useState("");
  const [royaltyDone, setRoyaltyDone] = useState(false);
  const [royaltySignature, setRoyaltySignature] = useState("");
  const [minted, setMinted] = useState<
    { name: string; address: string; signature: string }[]
  >([]);

  async function checkBalance(walletAddress: string) {
    const response = await fetch(DEVNET_RPC, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        jsonrpc: "2.0",
        id: 1,
        method: "getBalance",
        params: [walletAddress, { commitment: "confirmed" }],
      }),
    });

    const data = await response.json();
    if (!response.ok || data.error || typeof data.result?.value !== "number") {
      throw new Error("Could not read Devnet balance.");
    }
    setBalance(data.result.value / 1_000_000_000);
  }

  async function connectWallet() {
    setError("");
    setLoading(true);
    try {
      const provider = window.phantom?.solana ?? window.solana;
      if (!provider?.isPhantom) throw new Error("Please install Phantom Wallet.");

      const response = await provider.connect();
      createNovaraUmi(provider);
      const walletAddress = response.publicKey.toString();
      setAddress(walletAddress);
      await checkBalance(walletAddress);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Wallet connection failed.");
    } finally {
      setLoading(false);
    }
  }

  async function applyRoyalties() {
    setError("");
    setLoading(true);
    try {
      const provider = window.phantom?.solana ?? window.solana;
      if (!provider?.isPhantom || !address) {
        throw new Error("Please connect Phantom first.");
      }

      const umi = createNovaraUmi(provider);

      const result = await addCollectionPlugin(umi, {
        collection: COLLECTION_ADDRESS,
        plugin: {
          type: "Royalties",
          basisPoints: 500,
          creators: [
            { address: umi.identity.publicKey, percentage: 100 },
          ],
          ruleSet: ruleSet("None"),
        },
      }).sendAndConfirm(umi);

      setRoyaltyDone(true);
      setRoyaltySignature(String(result.signature));
      setProgress("NOVARA royalty configured: 5%");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not configure royalties."
      );
    } finally {
      setLoading(false);
    }
  }

  async function mintAll() {
    setError("");
    setLoading(true);
    setMinted([]);

    try {
      const provider = window.phantom?.solana ?? window.solana;
      if (!provider?.isPhantom || !address) {
        throw new Error("Please connect Phantom first.");
      }

      const umi = createNovaraUmi(provider);
      const collection = await fetchCollection(umi, COLLECTION_ADDRESS);

      for (let i = 0; i < NFTs.length; i++) {
        const nft = NFTs[i];
        setProgress(`Minting ${i + 1}/10: ${nft.name}`);

        const asset = generateSigner(umi);
        const result = await create(umi, {
          asset,
          collection,
          name: nft.name,
          uri: nft.uri,
        }).sendAndConfirm(umi);

        setMinted((previous) => [
          ...previous,
          {
            name: nft.name,
            address: asset.publicKey.toString(),
            signature: String(result.signature),
          },
        ]);
      }

      setProgress("All 10 NOVARA NFTs minted successfully!");
      await checkBalance(address);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Mint failed. Successfully minted NFTs are listed below."
      );
      await checkBalance(address).catch(() => {});
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col items-end gap-2">
      {address ? (
        <>
          <button
            onClick={() => {
              const provider = window.phantom?.solana ?? window.solana;
              provider?.disconnect();
              setAddress("");
              setBalance(null);
              setMinted([]);
              setProgress("");
              setError("");
            }}
            className="rounded-full border border-cyan-400/50 bg-cyan-400/10 px-6 py-3 text-sm font-semibold text-cyan-300"
          >
            {address.slice(0, 4)}...{address.slice(-4)} · Disconnect
          </button>

          <p className="text-xs text-cyan-300">
            Solana Devnet · {balance === null ? "Loading balance..." : `${balance.toFixed(4)} SOL`}
          </p>

          <button
            onClick={() => checkBalance(address).catch(() => setError("Balance refresh failed."))}
            className="text-xs text-gray-400 hover:text-cyan-300"
          >
            Refresh balance
          </button>

          <div className="rounded-xl border border-green-400/30 bg-green-500/10 px-5 py-3 text-right text-sm text-green-300">
            <p className="font-bold">✓ Royalty 5% Active</p>
            <p className="mt-1">✓ 100% creator share to connected wallet</p>
          </div>

          <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-5 py-3 text-right text-sm text-cyan-300">
            <p className="font-bold">✓ NOVARA Cyber Ants</p>
            <p className="mt-1">10 / 10 NFTs minted on Devnet</p>
          </div>

          {false && <button onClick={mintAll}>Mint NFTs</button>}

          {progress && <p className="max-w-sm text-right text-xs text-cyan-300">{progress}</p>}

          {minted.length > 0 && (
            <div className="max-w-sm text-right text-xs text-green-300">
              <p>Successfully minted: {minted.length}/10</p>
              {minted.map((nft) => (
                <p key={nft.address} className="mt-2 break-all">
                  {nft.name}
                  <br />
                  {nft.address}
                  <br />
                  <a
                    className="underline"
                    href={`https://explorer.solana.com/tx/${nft.signature}?cluster=devnet`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    View transaction
                  </a>
                </p>
              ))}
            </div>
          )}
        </>
      ) : (
        <button
          onClick={connectWallet}
          disabled={loading}
          className="rounded-full border border-cyan-400/50 bg-cyan-400/10 px-6 py-3 text-sm font-semibold text-cyan-300 disabled:opacity-50"
        >
          {loading ? "Connecting..." : "Connect Wallet"}
        </button>
      )}

      {error && <p className="max-w-sm text-right text-xs text-red-400">{error}</p>}
    </div>
  );
}
