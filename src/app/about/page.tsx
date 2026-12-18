"use client";

import { StyledCode } from "@/components/StyledCode";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";

const technologies = [
  "Python",
  "Java",
  "C/C++",
  "PHP",
  "JavaScript",
  "TypeScript",
  "Arduino",
  "Node.js",
  "Fastify",
  "Express",
  "React",
  "Tailwind CSS",
  "Spring Boot",
  "CodeIgniter",
  "AngularJS",
  "Vue.js",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Docker",
  "Nginx",
  "PM2",
  "Git",
  "GitHub",
  "n8n",
  "Ollama",
  "OpenCV",
  "YOLO",
];

export default function AboutPage() {
  const { language, t } = useLanguage();

  return (
    <div className="text-gray-300" lang={language}>
      <div className="grid grid-cols-1 gap-8 p-4 lg:grid-cols-2">
        {/* Text Column */}
        <div className="space-y-6">
          <div>
            <h1 className="mb-4 text-2xl font-bold text-slate-200">
              {t.about.title}
            </h1>
            <p className="text-slate-400 text-justify hyphens-auto">
              {t.about.intro}
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-slate-200">
              {t.about.technologiesTitle}
            </h2>
            <div className="flex flex-wrap gap-2">
              {technologies.map((tech) => (
                <Badge
                  key={tech}
                  variant="secondary"
                  className="rounded-md border border-gray-700 bg-gray-800/80 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:border-gray-600 hover:bg-gray-700 hover:text-white"
                >
                  {tech}
                </Badge>
              ))}
            </div>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-slate-200">
              {t.about.approachTitle}
            </h2>
            <p className="text-slate-400 text-justify hyphens-auto">
              {t.about.approachBody}
            </p>
          </div>

          <div>
            <h2 className="mb-3 text-xl font-semibold text-slate-200">
              {t.about.connectTitle}
            </h2>
            <p className="text-slate-400 text-justify hyphens-auto">
              {t.about.connectBody}
            </p>
          </div>
        </div>

        {/* Code Column */}
        <div className="rounded-lg bg-gray-800 p-4">
          <StyledCode code={t.about.codeSnippet} language="typescript" />
        </div>
      </div>
    </div>
  );
}
