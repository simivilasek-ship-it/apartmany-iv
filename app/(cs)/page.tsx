import { HomeView } from "@/components/HomeView";
import { getDict } from "@/lib/content";
import { buildPageMetadata } from "@/lib/site";

const t = getDict("cs");
export const metadata = buildPageMetadata("home", t.meta.title, t.meta.description);

export default function Page() {
  return <HomeView locale="cs" />;
}
