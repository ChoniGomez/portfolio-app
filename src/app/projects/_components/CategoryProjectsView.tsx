"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ModernInnerShadowCardVariant1 } from "./ModernInnerShadowCardVariant1";
import { useLanguage } from "@/contexts/LanguageContext";

export interface SerializedProject {
  slug: string;
  title: string;
  summary: string;
  technology: string;
  images: string[];
  link: string;
}

export function CategoryProjectsView({
  projects,
}: {
  projects: SerializedProject[];
}) {
  const { t } = useLanguage();

  return (
    <div className="p-4 text-gray-300">
      <div className="mb-6">
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-gray-400 transition-colors hover:text-gray-200"
        >
          <ArrowLeft className="h-5 w-5" />
          <span>{t.projects.backToCategories}</span>
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => {
          const translatedItem = t.projects.items[project.slug];
          const translatedTitle = translatedItem?.title || project.title;
          const translatedSummary = translatedItem?.summary || project.summary;
          const translatedTag =
            t.projects.categories[project.technology.toLowerCase()] ||
            project.technology;

          return (
            <ModernInnerShadowCardVariant1
              key={project.slug}
              title={translatedTitle}
              hoverTitle={`${t.projects.viewPrefix} ${translatedTitle}`}
              description={translatedSummary}
              tag={translatedTag}
              images={project.images}
              link={project.link}
            />
          );
        })}
      </div>
    </div>
  );
}
