import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
  title: "Page not found | Saral Bajracharya",
};

export default function NotFound() {
  return (
    <div className="container-x flex min-h-[65vh] flex-col justify-center py-24">
      <div className="grid gap-y-6 md:grid-cols-12 md:gap-x-8">
        <p className="t-label md:col-span-3">404</p>
        <div className="md:col-span-9">
          <h1 className="t-h1 max-w-[20ch]">This page doesn&apos;t exist.</h1>
          <p className="t-lead mt-5 max-w-[48ch]">
            The link may be broken, or the page may have moved. Try the homepage or the blog.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/" className="btn btn-primary group">
              <ArrowLeft size={16} strokeWidth={1.75} className="nudge nudge-back" aria-hidden />
              Back home
            </Link>
            <Link href="/blog" className="btn btn-secondary">
              Read the blog
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
