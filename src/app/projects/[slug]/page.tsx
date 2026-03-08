import { projectsData } from "@/data/portfolio";
import ProjectClient from "./ProjectClient";

export function generateStaticParams() {
  return projectsData.map((project) => ({ slug: project.id }));
}

type Props = { params: Promise<{ slug: string }> };

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  return <ProjectClient slug={slug} />;
}
