import { NextResponse, type NextRequest } from "next/server";

// Le français est servi sans préfixe : /work est réécrit en interne vers /fr/work.
// L'anglais vit sous /en. Un lien /fr/... explicite est redirigé vers l'URL sans préfixe.
export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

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
