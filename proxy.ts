import { NextResponse, type NextRequest } from "next/server";

export function proxy(request: NextRequest) {
  const forwardedHost = (
    request.headers.get("x-forwarded-host") ||
    request.headers.get("host")
  );
  const host = (forwardedHost || "").split(":")[0].toLowerCase();

  const protocol =
    request.headers.get("x-forwarded-proto") ||
    request.nextUrl.protocol.replace(":", "");

  const isLocalHost =
    host === "localhost" ||
    host === "127.0.0.1" ||
    host.endsWith(".localhost");
  const isProductionDomain =
    host === "gsobridalstudio.com" ||
    host === "www.gsobridalstudio.com";

  if (
    !isLocalHost &&
    isProductionDomain &&
    (host !== "www.gsobridalstudio.com" || protocol !== "https")
  ) {
    const target = new URL(request.nextUrl.pathname + request.nextUrl.search, "https://www.gsobridalstudio.com");
    return NextResponse.redirect(target, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/((?!_next/static|_next/image|favicon.ico|favicon.png|robots.txt|sitemap.xml|.*\\.(?:png|jpg|jpeg|gif|svg|webp|avif|mp4|webm)$).*)"
  ]
};
