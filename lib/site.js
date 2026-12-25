// The public web address, used for SEO. On Vercel it is filled in automatically.
// With a custom domain, set NEXT_PUBLIC_SITE_URL, e.g. https://www.example.com
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
