import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-center px-4 py-24 text-center sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-primary)]">
        404
      </p>
      <h1 className="mt-2 font-display text-4xl font-bold sm:text-5xl">
        Piece not found
      </h1>
      <p className="mt-3 max-w-md text-sm text-[var(--color-muted)]">
        The page or handcrafted item you&apos;re looking for may have moved or is
        no longer listed.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/products">Browse Products</Link>
        </Button>
        <Button asChild variant="outline">
          <Link href="/">Go Home</Link>
        </Button>
      </div>
    </div>
  );
}
