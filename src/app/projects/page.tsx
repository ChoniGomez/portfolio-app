import { getContents } from "@/lib/contents";
import { ProjectsCategoriesView } from "./_components/ProjectsCategoriesView";

export default function ProjectsPage() {
  const projects = getContents("projects");

  const technologies = projects.reduce(
    (acc, project) => {
      const tech = project.metadata.technology;
      if (tech) {
        acc[tech] = (acc[tech] || 0) + 1;
      }
      return acc;
    },
    {} as Record<string, number>,
  );

  const categories = Object.entries(technologies).map(([key, count]) => ({
    key,
    count,
  }));

  return <ProjectsCategoriesView categories={categories} />;
}
