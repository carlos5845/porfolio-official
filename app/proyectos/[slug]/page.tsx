import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  PROJECTS,
  getAdjacentProjects,
  getProjectBySlug,
} from "@/lib/data/projects";
import { ProjectDetailView } from "@/components/projects/ProjectDetailView";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Proyecto no encontrado | Carlos David Quispe Chata",
    };
  }

  return {
    title: `${project.title} | Carlos David Quispe Chata`,
    description: project.tagline,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const { prev, next } = getAdjacentProjects(slug);

  return (
    <main>
      <ProjectDetailView
        key={project.slug}
        project={project}
        prevProject={prev}
        nextProject={next}
      />
    </main>
  );
}
