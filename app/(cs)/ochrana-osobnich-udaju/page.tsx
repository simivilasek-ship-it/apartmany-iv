import { PrivacyView } from "@/components/PrivacyView";
import { getDict } from "@/lib/content";
import { buildPageMetadata } from "@/lib/site";

const t = getDict("cs");
export const metadata = buildPageMetadata(
  "privacy",
  t.meta.privacyTitle,
  t.meta.privacyDescription,
);

export default function Page() {
  return <PrivacyView locale="cs" />;
}
