import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section id="about" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <div className="space-y-5">
          <Reveal>
            <p className="text-sm font-semibold tracking-wider text-[#6366F1]">ABOUT</p>
            <h2 className="text-3xl font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
              Building clean, scalable web experiences
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="text-pretty leading-relaxed text-[#475569] dark:text-[#94A3B8]">
              I am a Bachelor of Science graduate with a strong interest in web development. I have completed web development training
              from Udemy and possess good communication skills. I am adaptable, quick to learn, and eager to grow in a corporate
              environment.
            </p>
          </Reveal>

          <div className="grid gap-3 sm:grid-cols-2">
            <Reveal delay={0.2} className="sm:col-span-1">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#A0AEC0]">
                  Location
                </p>
                <p className="mt-2 text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                  Gorakhpur, India
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.25} className="sm:col-span-1">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#A0AEC0]">
                  Strengths
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["Adaptable", "Quick learner", "Problem solver"].map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-[#0F172A] dark:text-[#E2E8F0]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur dark:bg-black/20">
          <Reveal>
            <h3 className="text-lg font-semibold text-[#0F172A] dark:text-[#E2E8F0]">Experience</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Kiosk Assistant at State Bank",
                "Carpenter (1.5+ years experience)",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <span className="mt-1 inline-flex h-2.5 w-2.5 shrink-0 rounded-full bg-[#06B6D4]" />
                  <span className="text-sm font-medium leading-relaxed text-[#0F172A] dark:text-[#E2E8F0]">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

