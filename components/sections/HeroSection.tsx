import Image from "next/image";
import { Download, ArrowRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { HeroVisual } from "@/components/hero/HeroVisual";

export function HeroSection() {
  return (
    <section id="home" className="scroll-mt-24 relative overflow-hidden">
      <HeroVisual />

      <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-10 sm:pb-20 sm:pt-14">
        <div className="grid items-center gap-10 md:grid-cols-2">
          <div className="space-y-6">
            <Reveal className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-[#0F172A] dark:text-[#E2E8F0]">
              <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
              Available for opportunities
            </Reveal>

            <Reveal>
              <h1 className="text-balance text-4xl font-semibold tracking-tight text-[#0F172A] dark:text-[#E2E8F0] sm:text-5xl">
                Hi, I&apos;m <span className="text-[#6366F1]">Vikas Vishwakarma</span>
              </h1>
              <p className="mt-3 text-pretty text-lg font-medium text-[#334155] dark:text-[#A7B2C8]">
                Web Developer | Fast Learner | Problem Solver
              </p>
              <p className="mt-4 max-w-prose text-pretty leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                Passionate about building modern web experiences with clean design and scalable architecture.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-2xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]/50"
                >
                  View Projects <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="/VikasResume.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-white/10 dark:text-[#E2E8F0] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]/50"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.25} className="pt-2">
              <div className="flex flex-wrap gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-xs text-[#64748B] dark:text-[#A0AEC0]">Location</p>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                    Gorakhpur, India
                  </p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                  <p className="text-xs text-[#64748B] dark:text-[#A0AEC0]">Focus</p>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                    UI/UX + Performance
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <Reveal className="relative mx-auto max-w-[420px]">
              <div className="rounded-[2.25rem] border border-white/10 bg-white/5 p-3 shadow-sm backdrop-blur dark:bg-black/20">
                <div className="relative overflow-hidden rounded-[1.7rem]">
                  <Image
                    src="/images/profile-1.png"
                    alt="Vikas Vishwakarma portrait"
                    width={520}
                    height={520}
                    priority
                    sizes="(max-width: 768px) 80vw, 420px"
                    className="h-auto w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

