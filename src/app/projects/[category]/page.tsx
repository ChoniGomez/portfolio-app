import { getContents } from "@/lib/contents";
import { notFound } from "next/navigation";
import {
  CategoryProjectsView,
  type SerializedProject,
} from "../_components/CategoryProjectsView";

const DEFAULT_IMAGE = "/images/projects/placeholder.png";

interface PageProps {
  params: Promise<{
    category: string;
  }>;
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function CategoryPage({ params }: PageProps) {
  const projects = getContents("projects");
  const { category } = await params;
  const decodedCategory = decodeURIComponent(category).toLowerCase();

  const filteredProjects = projects.filter(
    (project) =>
      project.metadata.technology?.toLowerCase() === decodedCategory ||
      project.metadata.technology?.toLowerCase() === category.toLowerCase(),
  );

  if (filteredProjects.length === 0) {
    notFound();
  }

  const serializedProjects: SerializedProject[] = filteredProjects.map(
    (project) => ({
      slug: project.slug,
      title: project.metadata.title,
      summary: project.metadata.summary,
      technology: project.metadata.technology || "Full-Stack",
      images:
        project.metadata.images && project.metadata.images.length > 0
          ? project.metadata.images
          : [project.metadata.image || DEFAULT_IMAGE],
      link: project.metadata.link || "https://github.com/ChoniGomez",
    }),
  );

  return <CategoryProjectsView projects={serializedProjects} />;
}
