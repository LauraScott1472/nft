"use client";

import { useEffect, useState } from "react";
import { getContract, type NFT } from "thirdweb";
import { getNFTs } from "thirdweb/extensions/erc721";
import { thirdwebClient, NFT_COLLECTION_ADDRESS, CHAIN } from "@/lib/thirdweb-client";
import NFTCard from "@/components/NFTCard";

export default function NftsPage() {
  const [nfts, setNfts] = useState<NFT[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchNFTs() {
      try {
        const contract = getContract({
          client: thirdwebClient,
          chain: CHAIN,
          address: NFT_COLLECTION_ADDRESS,
        });

        const allNfts = await getNFTs({ contract });
        setNfts(allNfts);
      } catch (err) {
        console.error("Failed to fetch NFTs:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchNFTs();
  }, []);

  if (loading) return <p className="p-6">Loading NFTs...</p>;

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {nfts.map((nft) => (
        <NFTCard key={nft.id} nft={nft} />
      ))}
    </div>
  );
}