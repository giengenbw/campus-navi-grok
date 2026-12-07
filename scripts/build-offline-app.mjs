import { copyFile, mkdir } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "vite";

const root = process.cwd();
const config = resolve(root, "vite.offline.config.ts");
await build({ configFile: config });
await mkdir(resolve(root, "public"), { recursive: true });
await copyFile(
  resolve(root, ".grok/offline-build/ziegler-campus-offline.html"),
  resolve(root, "public/ziegler-campus-offline.html"),
);
console.log("[offline-app] Wrote one-file editor to public/ziegler-campus-offline.html");
