const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // One "page not found" document for the whole site (app/global-not-found.tsx): there is
  // a root layout per language, so no single layout could wrap it.
  experimental: { globalNotFound: true },
  ...(basePath ? { basePath, assetPrefix: basePath } : {}),
};

export default nextConfig;
