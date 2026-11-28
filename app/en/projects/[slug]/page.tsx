import { ProjectPage, projectMetadata } from "@/components/portfolio/Pages";
import { projectParams } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams("en");
}

export function generateMetadata({ params }: Props) {
  return projectMetadata("en", params);
}

export default function Page({ params }: Props) {
  return <ProjectPage locale="en" params={params} />;
}
