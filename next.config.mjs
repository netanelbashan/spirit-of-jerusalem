import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";
/** Sent with every page. Files under public/ and /_next/static get theirs from public/_headers. */
const SECURITY = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

export default {
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: SECURITY }],
};

// בפיתוח המסד רץ במחשב, באותה צורה כמו בקלאודפלייר
initOpenNextCloudflareForDev();
