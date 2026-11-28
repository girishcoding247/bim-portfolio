import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bp-grid-dark relative grid min-h-[80vh] place-items-center bg-ink-950 px-5 pt-16 text-center">
      <div>
        <p className="font-mono text-xs tracking-[0.24em] text-clash uppercase">Error 404 · Element not found</p>
        <h1 className="font-display mt-4 text-4xl font-semibold text-white sm:text-5xl">This view isn&apos;t in the model.</h1>
        <Link href="/" className="mt-8 inline-flex bg-cyan-glow px-5 py-3 text-sm font-semibold text-ink-950 hover:bg-white">
          Back to home
        </Link>
      </div>
    </section>
  );
}
