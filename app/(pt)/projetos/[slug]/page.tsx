import { ProjectPage, projectMetadata } from "@/components/portfolio/Pages";
import { projectParams } from "@/data/site";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projectParams("pt");
}

export function generateMetadata({ params }: Props) {
  return projectMetadata("pt", params);
}

export default function Page({ params }: Props) {
  return <ProjectPage locale="pt" params={params} />;
}
