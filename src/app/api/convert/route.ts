import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { getConverterEndpoint } from "@/lib/config";

export async function POST(req: NextRequest) {
  try {
    // Build target URL with preserved query params
    const target = new URL(getConverterEndpoint() + "/"); // Append trailing slash if FastAPI route expects it (e.g., "/convert_media/")
    if (req.nextUrl?.search) {
      target.search = req.nextUrl.search;
    }

    // Forward headers except hop-by-hop and content-length/host
    const forwardHeaders: Record<string, string> = {};
    for (const [key, value] of req.headers) {
      const low = key.toLowerCase();
      if (["host", "content-length", "connection"].includes(low)) continue;
      if (value != null) forwardHeaders[low] = value;
    }

    // Ensure content-type is preserved if present
    const incomingContentType = req.headers.get("content-type");
    if (incomingContentType) {
      forwardHeaders["content-type"] = incomingContentType;
    }

    // Use middleware to proxy the request
    // Proxy using native fetch to work with App Router's NextRequest
    const reqBody = await req.arrayBuffer().catch(() => undefined);
    const proxied = await fetch(target.toString(), {
      method: req.method,
      headers: forwardHeaders,
      body:
        reqBody && (reqBody as ArrayBuffer).byteLength ? reqBody : undefined,
      redirect: "follow",
    });

    // Filter out hop-by-hop headers from the proxied response
    const responseHeaders: Record<string, string> = {};
    proxied.headers.forEach((value, key) => {
      const low = key.toLowerCase();
      if (
        [
          "connection",
          "keep-alive",
          "proxy-authenticate",
          "proxy-authorization",
          "te",
          "trailer",
          "transfer-encoding",
          "upgrade",
        ].includes(low)
      )
        return;
      responseHeaders[low] = value;
    });

    return new NextResponse(proxied.body, {
      status: proxied.status,
      headers: responseHeaders,
    });
  } catch (err) {
    console.error("Proxy error", err);
    const message = (err as Error)?.message ?? String(err);
    return NextResponse.json(
      { ok: false, error: "Proxy error", message },
      { status: 500 }
    );
  }
}

// Disable body parser to allow raw streaming
export const config = {
  api: {
    bodyParser: false,
  },
};
