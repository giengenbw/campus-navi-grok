import { createFileRoute } from "@tanstack/react-router";
import { CampusApp } from "@/components/campus/app";

export const Route = createFileRoute("/")({
  component: CampusApp,
});
