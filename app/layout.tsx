import "./globals.css";
import Link from "next/link";
import Providers from "./providers";
import ConnectWallet from "@/components/ConnectWallet";

export const metadata = {
  title: "NFT Marketplace",
  description: "Thirdweb v5 Marketplace + Collection",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <nav className="p-4 bg-gray-900 text-white flex justify-between items-center">
            <div className="flex gap-4">
              <Link href="/">Marketplace</Link>
              <Link href="/nfts">NFT Collection</Link>
            </div>
            <ConnectWallet />
          </nav>
          {children}
        </Providers>
      </body>
    </html>
  );
}