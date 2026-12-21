import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Prerendered pages do not use ISR; the existing ASSETS binding can hold them.
export default defineCloudflareConfig({ incrementalCache: staticAssetsCache });
