import { HomePage } from "@/components/portfolio/Pages";
import { copy, homePaths, pageMetadata } from "@/data/site";

export const metadata = pageMetadata("pt", homePaths, copy.pt.hero, copy.pt.homeDescription);

export default function Page() {
  return <HomePage locale="pt" />;
}
