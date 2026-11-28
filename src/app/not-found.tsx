import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bp-grid grid min-h-[80svh] place-items-center bg-paper px-5 pt-24 text-center">
      <div>
        <p className="font-mono text-xs tracking-[0.24em] text-muted uppercase">Error 404 — sheet not found</p>
        <h1 className="font-display mt-5 text-5xl font-medium tracking-[-0.03em] text-ink sm:text-7xl">This view isn&apos;t in the model.</h1>
        <Link href="/" className="link-line mt-10 inline-flex text-sm font-medium text-ink">
          Back to home
        </Link>
      </div>
    </section>
  );
}
