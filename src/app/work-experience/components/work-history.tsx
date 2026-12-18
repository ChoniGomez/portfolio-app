"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import {
  Award,
  Building2,
  CalendarDays,
  GraduationCap,
  MapPin,
} from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const WorkHistory = () => {
  const { language, t } = useLanguage();

  return (
    <div className="container mx-auto px-4 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="mb-16 text-center"
      >
        <h1 className="mb-4 text-4xl font-bold">{t.workExperience.title}</h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          {t.workExperience.subtitle}
        </p>
      </motion.div>

      <div className="mx-auto max-w-4xl">
        {t.workExperience.items.map((item, index) => (
          <motion.div
            key={`${item.company}-${index}`}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="relative mb-8"
          >
            <div className="absolute bottom-0 left-0 top-0 -ml-4 hidden w-px bg-border md:block">
              <div className="-ml-[6px] h-3 w-3 rounded-full bg-blue-500" />
            </div>

            <Card className="ml-4 p-6 transition-shadow hover:shadow-lg">
              <div className="mb-4 flex flex-col gap-4 md:flex-row">
                <div className="flex-1">
                  <div className="mb-2 flex items-center gap-2">
                    <h3 className="text-xl font-semibold">{item.role}</h3>
                  </div>
                  <div className="mb-4 flex items-center gap-2 text-muted-foreground">
                    <Building2 className="h-4 w-4 shrink-0" />
                    <span>{item.company}</span>
                  </div>
                  <p
                    className="text-justify text-muted-foreground hyphens-auto"
                    lang={language}
                  >
                    {item.description}
                  </p>
                </div>
                <div className="flex items-start gap-2 whitespace-nowrap text-sm text-muted-foreground">
                  <CalendarDays className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{item.period}</span>
                </div>
              </div>
            </Card>
          </motion.div>
        ))}

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-14"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <GraduationCap className="h-6 w-6 text-cyan-400" />
            <h2 className="text-2xl font-bold text-slate-200">
              {t.workExperience.educationTitle}
            </h2>
          </div>

          <Card className="ml-4 p-6 transition-shadow hover:shadow-lg">
            <div className="flex flex-col gap-4 md:flex-row md:justify-between">
              <div className="space-y-2">
                <h3 className="text-xl font-semibold">
                  {t.workExperience.education.degree}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Building2 className="h-4 w-4 shrink-0" />
                    {t.workExperience.education.institution}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 shrink-0" />
                    {t.workExperience.education.location}
                  </span>
                </div>
                <p className="pt-1 text-sm text-cyan-300/90">
                  {t.workExperience.education.status}
                </p>
              </div>
              <div className="flex items-start gap-2 whitespace-nowrap text-sm text-muted-foreground">
                <CalendarDays className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{t.workExperience.education.period}</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Certifications Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12"
        >
          <div className="mb-6 flex items-center gap-2.5">
            <Award className="h-6 w-6 text-cyan-400" />
            <h2 className="text-2xl font-bold text-slate-200">
              {t.workExperience.certificationsTitle}
            </h2>
          </div>

          <div className="ml-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {t.workExperience.certifications.map((cert, index) => (
              <Card
                key={`${cert.title}-${index}`}
                className="flex flex-col justify-between p-4 transition-colors hover:border-cyan-500/40"
              >
                <p className="text-sm font-medium text-slate-200">
                  {cert.title}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs text-muted-foreground">
                  <span>{cert.issuer}</span>
                  <span className="font-mono text-cyan-400/90">
                    {cert.year}
                  </span>
                </div>
              </Card>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default WorkHistory;
