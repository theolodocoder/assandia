"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link"; // Import the Next.js Link component

export default function NotFound() {
  const pathname = usePathname();

  // Log the not-found path to the console on the client side
  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      pathname
    );
  }, [pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-section">
      <div className="text-center max-w-md mx-auto p-8">
        <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <span className="text-4xl font-serif text-primary">404</span>
        </div>

        <h1 className="text-3xl font-serif text-foreground mb-4">
          Page Not Found
        </h1>
        <p className="text-muted-foreground font-light mb-8 leading-relaxed">
          The page you're looking for at <strong>{pathname}</strong> doesn't
          exist or has been moved. Let's get you back on track.
        </p>

        <div className="space-y-3">
          <Link
            href="/"
            className="inline-flex items-center justify-center premium-button px-8 py-3 text-base"
          >
            Return to Home
          </Link>
          <br />
          <Link
            href="/products"
            className="inline-flex items-center justify-center border border-border px-8 py-3 text-base text-foreground hover:bg-muted transition-colors duration-300"
          >
            Browse Products
          </Link>
        </div>
      </div>
    </div>
  );
}
