import { CatalogPage } from "@/components/portfolio/Pages";
import { catalogPaths, copy, pageMetadata } from "@/data/site";

export const metadata = pageMetadata("en", catalogPaths, copy.en.catalogTitle, copy.en.catalogIntro);

export default function Page() {
  return <CatalogPage locale="en" />;
}
