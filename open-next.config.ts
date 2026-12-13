import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Every page here is prerendered at build time and never revalidated, so the
// Worker serves that output as it is (read from the static assets) instead of
// rendering the page again on each request.
const config = {
  ...defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache }),
  // Run the Next.js build directly instead of the default `npm run build`,
  // whose "build" script already invokes this command — avoids recursion.
  buildCommand: "npx next build",
};

export default config;
