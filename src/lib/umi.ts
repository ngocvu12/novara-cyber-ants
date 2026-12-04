"use client";

import { mplCore } from "@metaplex-foundation/mpl-core";
import { createUmi } from "@metaplex-foundation/umi-bundle-defaults";
import { walletAdapterIdentity } from "@metaplex-foundation/umi-signer-wallet-adapters";
import type { PublicKey, Transaction, VersionedTransaction } from "@solana/web3.js";

const DEVNET_RPC = "https://api.devnet.solana.com";

type PhantomWallet = {
  publicKey?: PublicKey | null;
  signTransaction: <T extends Transaction | VersionedTransaction>(
    transaction: T
  ) => Promise<T>;
  signAllTransactions?: <T extends Transaction | VersionedTransaction>(
    transactions: T[]
  ) => Promise<T[]>;
};

export function createNovaraUmi(wallet: PhantomWallet) {
  const adapter = {
    publicKey: wallet.publicKey ?? null,
    signTransaction: wallet.signTransaction.bind(wallet),
    signAllTransactions: wallet.signAllTransactions?.bind(wallet),
  } as Parameters<typeof walletAdapterIdentity>[0];

  return createUmi(DEVNET_RPC)
    .use(mplCore())
    .use(walletAdapterIdentity(adapter));
}
