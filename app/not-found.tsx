import { DocumentShell } from "@/components/DocumentShell";
import { NotFoundView } from "@/components/NotFoundView";

/** Fallback 404 for static export / unknown paths (default locale). */
export default function NotFound() {
  return (
    <DocumentShell locale="cs">
      <NotFoundView locale="cs" />
    </DocumentShell>
  );
}
