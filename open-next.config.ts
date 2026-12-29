import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// בלי מטמון: כל עמוד נקרא מהמסד בזמן אמת, ולכן שינוי בפאנל מופיע מיד
export default {
  ...defineCloudflareConfig({}),
  // `npm run build` runs OpenNext, so OpenNext has to call Next.js directly
  buildCommand: "npx next build",
};
