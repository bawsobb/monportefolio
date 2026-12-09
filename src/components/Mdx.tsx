import { MDXRemote } from "next-mdx-remote/rsc";
import type { ReactNode } from "react";
import remarkGfm from "remark-gfm";
import { cleanHeading, slugify } from "@/lib/content";

function text(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(text).join("");
  if (node && typeof node === "object" && "props" in node) return text((node as { props: { children?: ReactNode } }).props.children);
  return "";
}

const components = {
  table: ({ children }: { children?: ReactNode }) => (
    <div className="not-prose my-8 overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-left text-sm [&_td]:border-t [&_td]:border-line [&_td]:px-4 [&_td]:py-2.5 [&_td]:align-top [&_td]:text-fg/85 [&_th]:bg-surface-2 [&_th]:px-4 [&_th]:py-2.5 [&_th]:font-mono [&_th]:text-xs [&_th]:uppercase [&_th]:tracking-wider [&_th]:text-muted [&_strong]:text-cyan [&_td:first-child]:text-muted">
        {children}
      </table>
    </div>
  ),
  h2: ({ children }: { children?: ReactNode }) => {
    const label = cleanHeading(text(children));
    return <h2 id={slugify(label)}>{label}</h2>;
  },
  h3: ({ children }: { children?: ReactNode }) => <h3>{cleanHeading(text(children))}</h3>,
  a: ({ href = "", children }: { href?: string; children?: ReactNode }) =>
    href.startsWith("http") ? (
      <a href={href} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    ) : (
      <a href={href}>{children}</a>
    ),
  img: ({ src = "", alt = "" }: { src?: string; alt?: string }) => (
    <span className="not-prose my-8 block overflow-hidden rounded-xl border border-line">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} loading="lazy" className="w-full" />
    </span>
  ),
};

export function Mdx({ source }: { source: string }) {
  return <MDXRemote source={source} components={components} options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }} />;
}
