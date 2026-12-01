import { NextRequest, NextResponse } from "next/server";

/**
 * Can this URL be embedded in an iframe? Reads the target's own
 * framing headers (X-Frame-Options / CSP frame-ancestors) so the
 * portfolio never pretends an embed works when it can't.
 */
const cache = new Map<string, { at: number; embeddable: boolean | "unknown" }>();
const TTL = 60 * 60 * 1000;

export async function GET(req: NextRequest) {
  const url = req.nextUrl.searchParams.get("url");
  if (!url || !/^https?:\/\//i.test(url)) {
    return NextResponse.json({ error: "invalid url" }, { status: 400 });
  }

  const hit = cache.get(url);
  if (hit && Date.now() - hit.at < TTL) {
    return NextResponse.json({ embeddable: hit.embeddable });
  }

  let embeddable: boolean | "unknown" = "unknown";
  try {
    const res = await fetch(url, {
      method: "HEAD",
      redirect: "follow",
      signal: AbortSignal.timeout(5000),
    });
    const xfo = (res.headers.get("x-frame-options") ?? "").toLowerCase();
    const csp = (res.headers.get("content-security-policy") ?? "").toLowerCase();

    if (xfo.includes("deny") || xfo.includes("sameorigin")) {
      embeddable = false;
    } else if (csp.includes("frame-ancestors")) {
      embeddable = csp.includes("'none'") ? false : true;
    } else {
      embeddable = true;
    }
  } catch {
    embeddable = "unknown";
  }

  cache.set(url, { at: Date.now(), embeddable });
  return NextResponse.json({ embeddable });
}
