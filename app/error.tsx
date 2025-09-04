// app/error.tsx
"use client"; // This is a required directive

import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { AlertTriangle, Home, RefreshCw } from "lucide-react";
import Link from "next/link";

// The component must accept `error` and `reset` props
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service (e.g., Sentry)
    console.error("Caught in GlobalError:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="max-w-md w-full text-center space-y-6">
        <div className="flex justify-center">
          <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
            <AlertTriangle className="w-10 h-10 text-primary" />
          </div>
        </div>

        <div className="space-y-3">
          <h1 className="text-2xl font-serif text-foreground">
            Something went wrong
          </h1>
          <p className="text-muted-foreground font-light leading-relaxed">
            We apologize for the inconvenience. Our team has been notified.
            Please try again or return home.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          {/* The reset function will try to re-render the route */}
          <Button
            onClick={() => reset()}
            className="premium-button flex items-center gap-2"
          >
            <RefreshCw className="w-4 h-4" />
            Try Again
          </Button>

          <Link href="/">
            <Button
              variant="outline"
              className="w-full sm:w-auto flex items-center gap-2"
            >
              <Home className="w-4 h-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        {/* Optionally display error details during development */}
        {process.env.NODE_ENV === "development" && (
          <div className="mt-8 p-4 bg-muted rounded text-left text-sm">
            <details>
              <summary className="cursor-pointer font-medium text-foreground">
                Error Details
              </summary>
              <pre className="mt-2 text-xs text-muted-foreground overflow-auto">
                {error.toString()}
              </pre>
            </details>
          </div>
        )}
      </div>
    </div>
  );
}
