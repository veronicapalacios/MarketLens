import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { AuthProvider } from "@/features/auth/AuthContext";
import "./globals.css";
import Link from "next/link";

//Font configuration
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

//Page metadata
export const metadata: Metadata = {
  title: "MarketLens | Product Catalog",
  description: "Explore, search and manage products with MarketLens.",
};

//Main application layout
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <AuthProvider>
          <header className="site-header">
            <Link href="/" className="site-logo">
                <span>MARKET LENS</span>
                <small>CURATED SHOPPING EXPERIENCE</small>
            </Link>
        </header>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}