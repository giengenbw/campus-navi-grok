import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

function inlineHtmlAssets(): Plugin {
  return {
    name: "campus-single-html",
    enforce: "post",
    generateBundle(_options, bundle) {
      const page = Object.values(bundle).find(
        (entry) => entry.type === "asset" && entry.fileName.endsWith(".html"),
      );
      if (!page || page.type !== "asset") throw new Error("Offline HTML entry was not emitted");
      let html = String(page.source);

      html = html.replace(/<link\b[^>]*>/gi, (tag) => {
        if (/rel=["']modulepreload["']/i.test(tag)) return "";
        if (!/rel=["']stylesheet["']/i.test(tag)) return tag;
        const href = tag.match(/href=["']([^"']+)["']/i)?.[1];
        const asset = href && bundle[href.replace(/^\.\//, "")];
        if (!asset || asset.type !== "asset") return tag;
        delete bundle[asset.fileName];
        return `<style>\n${String(asset.source)}\n</style>`;
      });

      let inlineScript = "";
      html = html.replace(
        /<script\b[^>]*src=["']([^"']+)["'][^>]*>\s*<\/script>/gi,
        (_tag, src: string) => {
          const file = src.replace(/^\.\//, "");
          const chunk = bundle[file];
          if (!chunk || chunk.type !== "chunk")
            throw new Error(`Offline JavaScript chunk missing: ${file}`);
          if (inlineScript) throw new Error("Expected a single offline app script");
          delete bundle[chunk.fileName];
          inlineScript = `<script>\n${chunk.code.replace(/<\/script/gi, "<\\/script")}\n</script>`;
          return "";
        },
      );

      const bodyEnd = html.lastIndexOf("</body>");
      if (!inlineScript || bodyEnd < 0)
        throw new Error("Offline app script or body end was not found");
      html = `${html.slice(0, bodyEnd)}\n${inlineScript}\n${html.slice(bodyEnd)}`;
      page.source = html;
      page.fileName = "ziegler-campus-offline.html";
    },
  };
}

export default defineConfig({
  base: "./",
  publicDir: false,
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  plugins: [tailwindcss(), react(), inlineHtmlAssets()],
  build: {
    outDir: ".grok/offline-build",
    emptyOutDir: true,
    cssCodeSplit: false,
    assetsInlineLimit: Number.POSITIVE_INFINITY,
    rollupOptions: {
      input: fileURLToPath(new URL("./offline.html", import.meta.url)),
      output: { codeSplitting: false, format: "iife", name: "ZieglerCampusOffline" },
    },
  },
});
