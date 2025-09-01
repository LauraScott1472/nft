"use client";
import React from "react";
import { ConnectButton } from "thirdweb/react";
import { thirdwebClient } from "@/lib/thirdweb-client";

export default function ConnectWallet() {
  return (
    <div>
      <ConnectButton client={thirdwebClient} />
    </div>
  );
}