import type { ReactNode } from "react";
import { DocumentShell, siteViewport } from "@/components/DocumentShell";

export const viewport = siteViewport;

export default function CzechLayout({ children }: { children: ReactNode }) {
  return <DocumentShell locale="cs">{children}</DocumentShell>;
}
