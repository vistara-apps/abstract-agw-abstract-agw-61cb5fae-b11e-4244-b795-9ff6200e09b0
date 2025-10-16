import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "HennaVerse - Digital Canvas for Henna Artists",
  description: "Empower henna artists to digitize their art, reach a global audience, and generate diverse income streams through Web3",
  keywords: ["henna", "digital art", "NFT", "marketplace", "Abstract", "Web3"],
  openGraph: {
    title: "HennaVerse - Digital Canvas for Henna Artists",
    description: "The Digital Canvas for Henna Artists and Enthusiasts",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
