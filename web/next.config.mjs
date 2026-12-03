import { redirects } from "./lib/redirects.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  trailingSlash: false,
  images: { formats: ["image/avif", "image/webp"] },
  /* بدون هذا العلم يرسم Next صفحة 404 داخل غلافه الافتراضي، فيضيع
     lang="ar" وdir="rtl". معه تملك الصفحة مستندها كاملاً. */
  experimental: { globalNotFound: true },
  redirects,
};

export default nextConfig;
