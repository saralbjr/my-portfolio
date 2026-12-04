"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="container-x flex min-h-[65vh] flex-col justify-center py-24">
      <div className="grid gap-y-6 md:grid-cols-12 md:gap-x-8">
        <p className="t-label md:col-span-3">Error</p>
        <div className="md:col-span-9">
          <h1 className="t-h1 max-w-[20ch]">Something went wrong.</h1>
          <p className="t-lead mt-5 max-w-[48ch]">
            An unexpected error stopped this page from loading. Please try again.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <button type="button" onClick={reset} className="btn btn-primary">
              Try again
            </button>
            <Link href="/" className="btn btn-secondary">
              Back home
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
