"use client";

import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export function LanguageToggle() {
  const { language, toggleLanguage, t } = useLanguage();

  const stopDragPropagation = (e: React.SyntheticEvent) => {
    e.stopPropagation();
  };

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        toggleLanguage();
      }}
      onMouseDown={stopDragPropagation}
      onTouchStart={stopDragPropagation}
      aria-label={t.common.switchLanguageAria}
      title={t.common.switchLanguageAria}
      className="flex cursor-pointer items-center gap-1.5 rounded border border-gray-700/80 bg-[#252526] px-2 py-0.5 font-mono text-[11px] leading-none text-gray-400 transition-colors duration-150 hover:border-cyan-500/50 hover:bg-[#2d2d30] hover:text-gray-200 focus:outline-none focus:ring-1 focus:ring-cyan-500/60"
    >
      <Globe className="h-3 w-3 shrink-0 text-cyan-400/90" />
      <span className="flex items-center gap-1 select-none">
        <span
          className={
            language === "es"
              ? "font-semibold text-cyan-300"
              : "text-gray-500 transition-colors"
          }
        >
          ES
        </span>
        <span className="text-gray-600">|</span>
        <span
          className={
            language === "en"
              ? "font-semibold text-cyan-300"
              : "text-gray-500 transition-colors"
          }
        >
          EN
        </span>
      </span>
    </button>
  );
}
