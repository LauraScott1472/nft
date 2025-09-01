"use client";
import React from "react";
import { MediaRenderer } from "thirdweb/react";
import { type NFT } from "thirdweb";
import { thirdwebClient } from "@/lib/thirdweb-client";

type NFTCardProps = {
  nft: NFT;
};

export default function NFTCard({ nft }: NFTCardProps) {
  const metadata = nft?.metadata ?? nft;

  return (
    <div className="border border-gray-200 p-3 rounded-lg shadow-sm bg-white">
      <div className="h-72 flex items-center justify-center">
        <MediaRenderer
          // 🚨 Pass the 'client' prop here 🚨
          client={thirdwebClient}
          src={metadata.image}
          alt={metadata.name}
          className="max-h-full max-w-full object-contain rounded-md"
        />
      </div>
      <h3 className="mt-2 font-semibold text-lg">
        {metadata?.name ?? `#${nft?.id ?? "?"}`}
      </h3>
      {metadata?.description && (
        <p className="text-sm text-gray-500 mt-1">{metadata.description}</p>
      )}
    </div>
  );
}