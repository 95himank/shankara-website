/** @type {import('next').NextConfig} */
const nextConfig = {
  // static HTML export — the build writes a plain `out/` folder you can
  // upload to any host; no Node server required.
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};
export default nextConfig;
