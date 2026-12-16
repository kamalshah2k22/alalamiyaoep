import { NextResponse, type NextRequest } from "next/server";
import { fields } from "@/content/fields";

/**
 * Runs before rendering, so it can set real status codes:
 * - 410 Gone for old WordPress URLs that should leave search indexes
 *   (see docs/redirects.md).
 * - 404 for unknown field slugs. With Cache Components the page shell streams
 *   with a 200 before notFound() can run, so the check happens here instead.
 */
const GONE = [
  /^\/how-investment-is-changing-sports\/?$/,
  /^\/category\/uncategorized\/?$/,
  /^\/(x|cache|r1)(-\d+)?\/?$/,
];
const FIELD_SLUGS = new Set<string>(fields.map((f) => f.slug));
const FIELD_PATH = /^\/job-seekers\/fields\/([^/]+)\/?$/;

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (GONE.some((re) => re.test(pathname))) {
    return new NextResponse("This page has been permanently removed.", {
      status: 410,
      headers: { "Content-Type": "text/plain; charset=utf-8", "X-Robots-Tag": "noindex" },
    });
  }

  const field = FIELD_PATH.exec(pathname)?.[1];
  if (field && !FIELD_SLUGS.has(field)) {
    // Rewrite to a path with no route, which renders app/not-found.tsx with a 404 status.
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/how-investment-is-changing-sports/:path*",
    "/category/:path*",
    "/x",
    "/x-:n",
    "/cache",
    "/cache-:n",
    "/r1",
    "/r1-:n",
    "/job-seekers/fields/:field",
  ],
};
