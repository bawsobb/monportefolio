import Link from "next/link";

// Rendue dans la mise en page de la langue ; textes bilingues car la langue
// n'est pas transmise à cette page.
export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-2xl flex-col items-center px-4 py-32 text-center">
      <p className="font-mono text-sm text-cyan">HTTP 404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">Page introuvable</h1>
      <p className="mt-3 text-muted">Cette page n&apos;existe pas ou a été déplacée. · This page does not exist.</p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className="rounded-lg bg-cyan px-4 py-2.5 text-sm font-semibold text-bg">Accueil</Link>
        <Link href="/en" className="rounded-lg border border-line-strong px-4 py-2.5 text-sm">Home (EN)</Link>
      </div>
    </section>
  );
}
