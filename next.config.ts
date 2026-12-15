import type { NextConfig } from "next";

/** "/foo", "foo/" → "/foo"; prazdne a "/" → "". */
function normalizeBasePath(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "/") return "";
  const withSlash = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withSlash.replace(/\/+$/, "");
}

// Apex domena: web bezi z korene. Prefix jen kdyz je NEXT_PUBLIC_BASE_PATH
// vylozene nastaveny. next/image s unoptimized basePath samo neprida —
// verejne soubory prefixuje withBase().
const configuredBasePath = process.env.NEXT_PUBLIC_BASE_PATH;
const basePath =
  configuredBasePath !== undefined ? normalizeBasePath(configuredBasePath) : "";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // Dev browsery / agenty často jdou přes 127.0.0.1 místo localhost.
  allowedDevOrigins: ["127.0.0.1", "localhost"],
  ...(basePath
    ? {
        basePath,
        assetPrefix: basePath,
      }
    : {}),
  env: {
    NEXT_PUBLIC_BASE_PATH: basePath,
  },
};

export default nextConfig;
