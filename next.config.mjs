/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',       // static site in /out, deploy anywhere (Netlify, Cloudflare, Apache/Laragon)
  trailingSlash: true,    // /services/ -> out/services/index.html
  images: { unoptimized: true },
  reactStrictMode: true,
}
export default nextConfig
