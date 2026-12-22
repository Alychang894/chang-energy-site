/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  experimental: {
    // The residential signup route fills APG&E contract PDFs from
    // lib/contracts at request time — make sure they ship with the function.
    outputFileTracingIncludes: {
      "/api/residential-signup": ["./lib/contracts/*.pdf"],
    },
  },
};
export default nextConfig;
