import { Providers } from "@/components/Provider";
import Footer from "@/components/sections/Footer";
import Header from "@/components/sections/Header";
import TopBar from "@/components/sections/TopBar";
import type { Metadata } from "next";
import { Inter, Libre_Baskerville } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

const libreBaskerville = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: {
    default: "Your E-commerce Store",
    template: "%s | Your Store",
  },
  description: "Premium products and exceptional service",
  keywords: ["ecommerce", "premium", "products", "shopping"],
  authors: [{ name: "Your Store" }],
  creator: "Your Store",
  metadataBase: new URL("https://yourstore.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourstore.com",
    siteName: "Your Store",
    title: "Your E-commerce Store",
    description: "Premium products and exceptional service",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Your Store",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Your E-commerce Store",
    description: "Premium products and exceptional service",
    images: ["/og-image.jpg"],
    creator: "@yourstore",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${libreBaskerville.variable}`}
    >
      <body className="font-sans antialiased">
        <Providers>
          <div className="min-h-screen flex flex-col">
            <TopBar />
            <Header />
            <main className="flex-grow my-10">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}
