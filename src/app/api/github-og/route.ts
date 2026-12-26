import { NextRequest, NextResponse } from "next/server";

const GITHUB_OG_BASE = "https://opengraph.githubassets.com";

// Using Node.js runtime for better compatibility and to avoid static generation warnings
// Caching is still handled via Cache-Control headers and Next.js fetch cache
// export const runtime = "edge"; // Removed - using default Node.js runtime

function isSafeSegment(s: string): boolean {
    // Conservative allowlist for GitHub owner/repo segments.
    // (GitHub has stricter rules, but this blocks pathological input.)
    if (s.length < 1 || s.length > 100) return false;
    return /^[A-Za-z0-9._-]+$/.test(s);
}

function timeoutSignal(ms: number): AbortSignal | undefined {
    if (typeof AbortSignal === "undefined") return undefined;
    if ("timeout" in AbortSignal) {
        return (AbortSignal as unknown as { timeout: (ms: number) => AbortSignal }).timeout(ms);
    }
    return undefined;
}

export async function GET(req: NextRequest) {
    const url = new URL(req.url);
    const searchParams = url.searchParams;

    const owner = searchParams.get("owner");
    const repo = searchParams.get("repo");
    // Optional cache version – lets you force a refresh without changing owner/repo
    const v = searchParams.get("v") ?? "stable";

    if (!owner || !repo) {
        return new NextResponse("Missing owner or repo", { status: 400 });
    }
    if (!isSafeSegment(owner) || !isSafeSegment(repo) || v.length > 64) {
        return new NextResponse("Invalid parameters", { status: 400 });
    }

    const targetUrl = `${GITHUB_OG_BASE}/1/${encodeURIComponent(owner)}/${encodeURIComponent(
        repo,
    )}?v=${encodeURIComponent(v)}`;

    try {
        const res = await fetch(targetUrl, {
            headers: {
                Accept: "image/*",
            },
            // Cache this image on the edge for a day; only one origin request per
            // owner/repo/v combo in that window, regardless of how many visitors you get.
            next: { revalidate: 60 * 60 * 24 },
            signal: timeoutSignal(10_000),
        });

        if (!res.ok) {
            return new NextResponse("Failed to fetch GitHub OG image", { status: res.status });
        }

        const buffer = await res.arrayBuffer();
        const upstreamType = (res.headers.get("content-type") ?? "").split(";")[0].trim().toLowerCase();
        const contentType = ["image/png", "image/jpeg", "image/webp", "image/gif"].includes(upstreamType)
            ? upstreamType
            : "image/png";

        return new NextResponse(buffer, {
            status: 200,
            headers: {
                "Content-Type": contentType,
                // Cache for browsers and CDNs; Vercel will respect s-maxage for its edge cache
                "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=604800",
            },
        });
    } catch (error) {
        console.error("[github-og] error", error);
        return new NextResponse("Error fetching GitHub OG image", { status: 500 });
    }
}


