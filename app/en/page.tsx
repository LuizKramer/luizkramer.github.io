import { HomePage } from "@/components/portfolio/Pages";
import { copy, homePaths, pageMetadata } from "@/data/site";

export const metadata = pageMetadata("en", homePaths, copy.en.hero, copy.en.homeDescription);

export default function Page() {
  return <HomePage locale="en" />;
}
