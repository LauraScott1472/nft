"use client";

import { useState } from "react";
import { useActiveAccount, useSendTransaction } from "thirdweb/react";
import { buyFromListing, type DirectListing } from "thirdweb/extensions/marketplace";
import { getContract } from "thirdweb";
import { sepolia } from "thirdweb/chains";
import { thirdwebClient } from "@/lib/thirdweb-client";

const MARKETPLACE_ADDRESS = "0x308D089ac642d457F0075b4d491A1F543616d7f4";

export default function ListingCard({ listing }: { listing: DirectListing }) {
  const account = useActiveAccount();
  const { mutate: sendTx, isPending } = useSendTransaction();
  const [error, setError] = useState("");

  async function handleBuy() {
    if (!account) {
      setError("Please connect your wallet first.");
      return;
    }

    try {
      const marketplace = getContract({
        client: thirdwebClient,
        chain: sepolia,
        address: MARKETPLACE_ADDRESS,
      });

      const tx = buyFromListing({
        contract: marketplace,
        listingId: listing.id,
        quantity: 1n,
        recipient: account.address,
      });

      sendTx(tx, {
        onSuccess: () => {
          alert("✅ Purchase successful!");
        },
        onError: (err) => {
          // 🚨 IMPROVED ERROR MESSAGE 🚨
          console.error("Purchase failed:", err);
          setError(err.message || "❌ Transaction failed. Check console for details.");
        },
      });
    } catch (err: any) {
      console.error(err);
      setError(err.message || "Unexpected error occurred.");
    }
  }

  return (
    <div className="border rounded-lg p-4 shadow-md bg-white">
      <img
        src={listing.asset.metadata?.image || ""}
        alt={listing.asset.metadata?.name || "NFT"}
        className="w-full h-64 object-cover rounded-md"
      />
      <h2 className="mt-2 font-semibold">{listing.asset.metadata?.name}</h2>
      <p className="text-sm text-gray-500">{listing.asset.metadata?.description}</p>

      <div className="mt-3">
        <p className="text-sm">
          <span className="font-semibold">Price:</span>{" "}
          {listing.pricePerToken}{" "}
          {listing.currencyContractAddress ===
            "0x1c7D4B196Cb0C7B01d743Fbc6116a902379C7238"
            ? "USDC"
            : "Token"}
        </p>
      </div>

      <button
        onClick={handleBuy}
        disabled={isPending}
        className="mt-4 w-full bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-lg transition disabled:opacity-50"
      >
        {isPending ? "Processing..." : "Buy"}
      </button>
r5r4w1
      {error && <p className="mt-2 text-red-600 text-sm">{error}</p>}
    </div>
  );
}