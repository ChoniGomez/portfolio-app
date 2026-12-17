"use client";

import Link from "next/link";
import { Folder } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface CategoryCount {
  key: string;
  count: number;
}

export function ProjectsCategoriesView({
  categories,
}: {
  categories: CategoryCount[];
}) {
  const { t } = useLanguage();

  return (
    <div className="p-4 text-gray-300">
      <h1 className="mb-6 text-3xl font-bold">{t.projects.categoriesTitle}</h1>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map(({ key, count }) => {
          const translatedLabel =
            t.projects.categories[key.toLowerCase()] || key;

          return (
            <Link
              key={key}
              href={`/projects/${key.toLowerCase()}`}
              className="group relative flex flex-col items-center rounded-lg border border-gray-700 bg-gray-800/50 p-6 transition-all duration-300 hover:border-gray-600 hover:bg-gray-800/70"
            >
              <Folder className="mb-4 h-16 w-16 text-gray-400 group-hover:text-gray-300" />
              <h2 className="mb-2 text-center text-xl font-semibold">
                {translatedLabel}
              </h2>
              <p className="text-sm text-gray-400">
                {count}{" "}
                {count === 1
                  ? t.projects.projectSingular
                  : t.projects.projectPlural}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
