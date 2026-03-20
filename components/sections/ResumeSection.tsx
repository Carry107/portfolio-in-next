import { Reveal } from "@/components/Reveal";
import { Download } from "lucide-react";

export function ResumeSection() {
  return (
    <section id="resume" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
        <div className="space-y-4">
          <Reveal>
            <p className="text-sm font-semibold tracking-wider text-[#6366F1]">RESUME</p>
            <h2 className="mt-2 text-3xl font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
              Download my resume
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-prose text-pretty text-[#475569] dark:text-[#94A3B8]">
              Download my resume to know more about my experience, skills, and strengths. You can also
              reach out via the contact section below.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15}>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(99,102,241,0.25),transparent_45%),radial-gradient(circle_at_80%_40%,rgba(6,182,212,0.18),transparent_45%),radial-gradient(circle_at_50%_90%,rgba(245,158,11,0.12),transparent_45%)]" />
            <div className="relative space-y-4">
              <p className="text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                Resume PDF (static file download)
              </p>
              <a
                href="/VikasResume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-2xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]/50"
              >
                <Download className="h-4 w-4" />
                Download Resume (PDF)
              </a>
              <p className="text-xs text-[#64748B] dark:text-[#A0AEC0]">
                If download doesn’t start, open the PDF from the link.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

