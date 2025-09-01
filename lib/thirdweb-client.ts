import { createThirdwebClient } from "thirdweb";
import { sepolia } from "thirdweb/chains";

// Ensure your .env.local file has this variable
export const thirdwebClient = createThirdwebClient({
  clientId: process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID!,
});

export const MARKETPLACE_ADDRESS =
  (process.env.NEXT_PUBLIC_MARKETPLACE_ADDRESS as string) || "";
export const NFT_COLLECTION_ADDRESS =
  (process.env.NEXT_PUBLIC_NFT_COLLECTION_ADDRESS as string) || "";
export const USDC_ADDRESS =
  (process.env.NEXT_PUBLIC_USDC_ADDRESS as string) || "";
export const CHAIN = sepolia;