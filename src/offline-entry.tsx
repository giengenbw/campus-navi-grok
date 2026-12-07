import { createRoot } from "react-dom/client";
import { CampusApp } from "@/components/campus/app";
import { BgStyleSwitcher } from "@/components/bg-style-switcher";
import "@/styles.css";

// Standalone entry intentionally skips server auth and preview-only host chrome.
createRoot(document.getElementById("root")!).render(
  <>
    <BgStyleSwitcher />
    <CampusApp />
  </>,
);
