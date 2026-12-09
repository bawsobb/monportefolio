import { NextResponse, type NextRequest } from "next/server";

// Le français est servi sans préfixe : /work est réécrit en interne vers /fr/work.
// L'anglais vit sous /en. Un lien /fr/... explicite est redirigé vers l'URL sans préfixe.
const OLD_HOST = "bengaly-secops.vercel.app";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Ancienne adresse : tout est redirigé vers le domaine du site, même chemin.
  if (req.headers.get("host") === OLD_HOST) {
    return NextResponse.redirect(new URL(`${pathname}${req.nextUrl.search}`, "https://www.bengaly.dev"), 308);
  }

  if (pathname === "/fr" || pathname.startsWith("/fr/")) {
    const url = req.nextUrl.clone();
    url.pathname = pathname.slice(3) || "/";
    return NextResponse.redirect(url, 308);
  }
  if (pathname === "/en" || pathname.startsWith("/en/")) return NextResponse.next();

  const url = req.nextUrl.clone();
  url.pathname = `/fr${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  // Tout sauf les fichiers statiques et les routes internes de Next.
  matcher: ["/((?!_next|api|.*\\..*).*)"],
};
