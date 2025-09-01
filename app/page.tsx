"use client";

import { useEffect, useState } from "react";
import { getContract } from "thirdweb";
import { getAllListings, type DirectListing } from "thirdweb/extensions/marketplace";
import { thirdwebClient, MARKETPLACE_ADDRESS, CHAIN } from "@/lib/thirdweb-client";
import ListingCard from "@/components/ListingCard";

export default function HomePage() {
  const [listings, setListings] = useState<DirectListing[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchListings() {
      try {
        const contract = getContract({
          client: thirdwebClient,
          chain: CHAIN,
          address: MARKETPLACE_ADDRESS,
        });

        const allListings = await getAllListings({ contract });
        setListings(allListings);
      } catch (err) {
        console.error("Failed to fetch listings:", err);
      } finally {
        setLoading(false);
      }
    }

    fetchListings();
  }, []);

  if (loading) return <p className="p-6">Loading marketplace listings...</p>;

  return (
    <div className="p-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {listings.length > 0 ? (
        listings.map((listing) => (
          <ListingCard key={listing.id} listing={listing} />
        ))
      ) : (
        <p>No active listings found.</p>
      )}
    </div>
  );
}