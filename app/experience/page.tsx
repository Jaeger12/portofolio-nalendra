"use client"

import Link from "next/link";
import SkillSection from "../components/experience/SkillSection";
import ProjectSection from "../components/experience/ProjectSection";
import ExperienceJourney from "../components/experience/ExperienceJourney";

export default function ExperiencePage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07090F] text-white">
      <ExperienceJourney />
      <SkillSection />
      <ProjectSection />

      <section className="border-t border-white/10 px-6 py-16 sm:px-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 rounded-[32px] border border-white/10 bg-[#07101e]/90 px-8 py-10 text-center sm:flex-row sm:justify-between sm:text-left">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-[#178BFF]">
              Back to Home
            </p>
            <h2 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-5xl">
              Return to the main portfolio page.
            </h2>
          </div>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-full border border-[#178BFF]/50 bg-[#178BFF]/10 px-7 py-3 text-sm uppercase tracking-[0.28em] text-white transition duration-300 hover:border-[#178BFF] hover:bg-[#178BFF]/20"
          >
            Return Home
            <span aria-hidden="true" className="ml-3">
              →
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
