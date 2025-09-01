"use client";
import React from "react";
import { ThirdwebProvider } from "thirdweb/react";
import { sepolia } from "thirdweb/chains";
import { thirdwebClient } from "@/lib/thirdweb-client";

type Props = { children: React.ReactNode };

export default function Providers({ children }: Props) {
  return (
    <ThirdwebProvider client={thirdwebClient} activeChain={sepolia}>
      {children}
    </ThirdwebProvider>
  );
}