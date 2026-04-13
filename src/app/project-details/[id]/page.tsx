import type { Metadata } from "next";
import { getAllProjects, getProjectById } from "@/lib/projects";
import ProjectDetailsPage from "@/components/pages/ProjectDetailsPage";

interface ProjectDetailsProps {
  params: Promise<{ id: string }>;
}

/**
 * Generates static params for all project detail pages at build time.
 * This enables SSG — each project page is pre-rendered.
 */
export async function generateStaticParams() {
  const projects = getAllProjects();
  return projects.map((project) => ({ id: project.id }));
}

/**
 * Dynamic metadata for each project page (SEO).
 */
export async function generateMetadata({
  params,
}: ProjectDetailsProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);

  return {
    title: project?.title ?? "Project Details",
    description: project?.description ?? "View project details and technologies used.",
  };
}

/**
 * Project details page — Server Component that loads project data
 * at build time and passes it to the client component.
 */
export default async function Page({ params }: ProjectDetailsProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    return (
      <div className="w-full min-h-screen flex items-center justify-center">
        <p className="text-gray-400 text-xl">Project not found.</p>
      </div>
    );
  }

  return <ProjectDetailsPage project={project} />;
}
