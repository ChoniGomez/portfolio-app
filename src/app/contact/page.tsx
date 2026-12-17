"use client";

import { StyledCode } from "@/components/StyledCode";
import { ContactForm } from "@/components/ContactForm";
import { useLanguage } from "@/contexts/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <div className="text-gray-300">
      <div className="relative lg:grid lg:grid-cols-2 lg:gap-8">
        {/* Code Section */}
        <div className="mb-6 mt-4">
          <div className="rounded-lg bg-gray-800">
            <h2 className="mb-6 px-6 pt-6 text-xl font-semibold text-gray-200">
              {t.contact.linksTitle}
            </h2>
            <StyledCode code={t.contact.codeSnippet} language="json" />
          </div>
        </div>

        {/* Vertical Divider - only visible on lg screens */}
        <div className="hidden lg:absolute lg:inset-y-4 lg:left-1/2 lg:block lg:w-px lg:-translate-x-1/2 lg:bg-gray-700" />

        {/* Contact Form Section */}
        <div className="mb-6 mt-4">
          <div className="rounded-lg bg-gray-800 p-6">
            <h2 className="mb-6 text-xl font-semibold text-gray-200">
              {t.contact.formTitle}
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
