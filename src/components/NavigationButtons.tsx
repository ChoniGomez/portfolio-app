"use client";

import Link from "next/link";
import { useTabsContext } from "@/contexts/TabsContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { SkillIconsTypescript } from "./Icons/SkillIconsTypescript";
import { VscodeIconsFileTypeLightJson } from "./Icons/VscodeIconsFileTypeLightJson";

export function NavigationButtons() {
  const { addTab } = useTabsContext();
  const { t } = useLanguage();

  return (
    <div className="flex flex-wrap gap-4">
      <Link
        href="/about"
        className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white transition-colors hover:bg-blue-700"
        onClick={() =>
          addTab({
            name: "about.ts",
            path: "/about",
            icon: SkillIconsTypescript,
          })
        }
      >
        {t.home.learnMore}
      </Link>
      <Link
        href="/contact"
        className="rounded-md border border-slate-600 px-4 py-2 font-medium text-slate-200 transition-all duration-200 hover:border-slate-400 hover:bg-slate-800 hover:text-white"
        onClick={() =>
          addTab({
            name: "contact.json",
            path: "/contact",
            icon: VscodeIconsFileTypeLightJson,
          })
        }
      >
        {t.home.contact}
      </Link>
      <a
        href={t.cvUrl}
        download={t.cvFileName}
        className="rounded border border-[#18B4C8] px-4 py-2 font-medium text-[#18B4C8] transition-colors hover:bg-[#18B4C8] hover:text-gray-900"
      >
        {t.home.downloadCv}
      </a>
    </div>
  );
}
