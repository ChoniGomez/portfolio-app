"use client";

import { GitBranchIcon } from "lucide-react";
import { SiGithub, SiLinkedin } from "react-icons/si";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useTabsContext } from "@/contexts/TabsContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { useState, useEffect } from "react";
import { VscodeIconsFileTypeDotenv } from "../Icons/VscodeIconsFileTypeDotenv";

function LastUpdated() {
  const { t } = useLanguage();
  const [isoDate, setIsoDate] = useState<string>("");
  const [fallbackDate, setFallbackDate] = useState<string>("");

  useEffect(() => {
    async function fetchLastUpdated() {
      try {
        const response = await fetch("/api/last-updated");
        const data = await response.json();
        if (data.isoDate) {
          setIsoDate(data.isoDate);
        }
        if (data.lastUpdated) {
          setFallbackDate(data.lastUpdated);
        }
      } catch (error) {
        console.error("Error fetching last updated time:", error);
      }
    }
    fetchLastUpdated();
  }, []);

  if (!isoDate && !fallbackDate) return null;

  let formattedDate = fallbackDate || t.footer.unknown;
  if (isoDate) {
    const parsed = new Date(isoDate);
    if (!Number.isNaN(parsed.getTime())) {
      formattedDate = parsed.toLocaleDateString(t.locale, {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    }
  }

  return (
    <div className="flex items-center gap-1">
      <span>
        {t.footer.lastUpdated}: {formattedDate}
      </span>
    </div>
  );
}

export function Footer() {
  const router = useRouter();
  const { addTab } = useTabsContext();
  const { t } = useLanguage();

  const handleStatsClick = (e: React.MouseEvent) => {
    e.preventDefault();
    addTab({
      name: "coding-stats.env",
      path: "/coding-stats",
      icon: VscodeIconsFileTypeDotenv,
    });
    router.push("/coding-stats");
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 flex h-6 items-center justify-between border-t border-gray-800 bg-[#1f1f1f] px-3 text-[11px] text-gray-400">
      <div className="flex items-center gap-3">
        <Image src="/PC_Favicon.png" alt="PC Logo" width={16} height={16} />
        <Link
          href="https://github.com/ChoniGomez"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1.5 hover:text-gray-300"
        >
          <GitBranchIcon size={12} />
          <span>main</span>
        </Link>
        <Link
          href="https://github.com/ChoniGomez"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center hover:text-gray-300"
        >
          <SiGithub size={14} />
        </Link>
        <Link
          href="https://www.linkedin.com/in/jonathanmgomez/"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center hover:text-gray-300"
        >
          <SiLinkedin size={14} />
        </Link>
        <Link
          href="/coding-stats"
          className="flex items-center hover:text-gray-300"
          title={t.footer.codingStatsTitle}
          onClick={handleStatsClick}
        >
          <Image
            src="https://wakatime.com/badge/user/80aca99d-fb3d-4239-8ed6-9f39fbcab253.svg"
            alt="Total time coded"
            width={100}
            height={16}
            style={{ width: "auto", height: "auto" }}
            className="max-h-4"
          />
        </Link>
        <LastUpdated />
      </div>
      <div className="flex items-center gap-3">
        <span>TypeScript</span>
        <span>UTF-8</span>
        <span>LF</span>
      </div>
    </div>
  );
}

