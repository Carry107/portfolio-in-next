import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import type { Project } from "@/lib/projects";
import { projects } from "@/lib/projects";
import { ArrowRight } from "lucide-react";

function ProjectCard({ project }: { project: Project }) {
  return (
    <a
      href={project.href}
      className="group block h-full rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur transition hover:border-[#6366F1]/40 hover:bg-white/10"
    >
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5">
        <Image
          src={project.image}
          alt={`${project.title} preview`}
          width={900}
          height={500}
          loading="lazy"
          className="h-44 w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-70 transition group-hover:opacity-100" />
      </div>

      <div className="mt-5 space-y-3">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
            {project.title}
          </h3>
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[#6366F1] transition group-hover:bg-white/10">
            <ArrowRight className="h-4 w-4" />
          </span>
        </div>
        <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-[#0F172A] dark:text-[#E2E8F0]"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </a>
  );
}

export function ProjectsSection() {
  return (
    <section id="projects" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <Reveal>
        <p className="text-sm font-semibold tracking-wider text-[#6366F1]">PROJECTS</p>
        <h2 className="mt-2 text-3xl font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
          Selected work & experiments
        </h2>
      </Reveal>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {projects.map((project, idx) => (
          <Reveal key={project.title} delay={idx * 0.07}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

