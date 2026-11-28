import { CatalogPage } from "@/components/portfolio/Pages";
import { catalogPaths, copy, pageMetadata } from "@/data/site";

export const metadata = pageMetadata("pt", catalogPaths, copy.pt.catalogTitle, copy.pt.catalogIntro);

export default function Page() {
  return <CatalogPage locale="pt" />;
}
