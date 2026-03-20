import {
  Atom,
  Braces,
  Code,
  MessagesSquare,
  Paintbrush,
  RefreshCcw,
  Rocket,
} from "lucide-react";
import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";
import { skills } from "@/lib/skills";

const iconBySkill: Record<string, ReactNode> = {
  HTML: <Code className="h-6 w-6" />,
  CSS: <Paintbrush className="h-6 w-6" />,
  JavaScript: <Braces className="h-6 w-6" />,
  React: <Atom className="h-6 w-6" />,
  "Next.js": <Rocket className="h-6 w-6" />,
  "Communication Skills": <MessagesSquare className="h-6 w-6" />,
  Adaptability: <RefreshCcw className="h-6 w-6" />,
};

export function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <Reveal>
        <p className="text-sm font-semibold tracking-wider text-[#6366F1]">SKILLS</p>
        <h2 className="mt-2 text-3xl font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
          Practical skills that ship real UI
        </h2>
      </Reveal>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((skill, idx) => (
          <Reveal key={skill} delay={idx * 0.06} className="group">
            <div className="h-full rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur transition hover:border-[#6366F1]/40 hover:bg-white/10">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6366F1]/15 text-[#6366F1] transition group-hover:bg-[#6366F1]/25">
                  {iconBySkill[skill]}
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                    {skill}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                {skill === "HTML"
                  ? "Semantic structure and accessibility-first markup."
                  : skill === "CSS"
                    ? "Responsive layouts, animations, and polished styling."
                    : skill === "JavaScript"
                      ? "Interactive logic with modern ES patterns."
                      : skill === "React"
                        ? "Component-driven UI with reusable patterns."
                        : skill === "Next.js"
                          ? "Fast, SEO-friendly pages with clean architecture."
                          : skill === "Communication Skills"
                            ? "Clear collaboration and stakeholder-friendly updates."
                            : "Quick to learn, adapt, and improve continuously."}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

