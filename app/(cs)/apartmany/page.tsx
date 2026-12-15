import { ApartmentsPage } from "@/components/pages/ApartmentsPage";
import { getDict } from "@/lib/content";
import { buildPageMetadata } from "@/lib/site";

const t = getDict("cs");
export const metadata = buildPageMetadata(
  "apartments",
  t.meta.apartmentsTitle,
  t.meta.apartmentsDescription,
);

export default function Page() {
  return <ApartmentsPage locale="cs" />;
}
