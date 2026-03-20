import { Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { Reveal } from "@/components/Reveal";
import { CopyButton } from "@/components/common/copy-button";

const contact = {
  email: "viku7383@gmail.com",
  phone: "+91 6388997383",
  location: "Gorakhpur, India",
};

const socials = [
  { name: "GitHub", href: "#", Icon: FaGithub },
  { name: "LinkedIn", href: "#", Icon: FaLinkedin },
  { name: "Twitter", href: "#", Icon: FaTwitter },
  { name: "Instagram", href: "#", Icon: FaInstagram },
];

export function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <div className="grid gap-10 lg:grid-cols-2 lg:items-start">
        <div className="space-y-4">
          <Reveal>
            <p className="text-sm font-semibold tracking-wider text-[#6366F1]">CONTACT</p>
            <h2 className="mt-2 text-3xl font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
              Let&apos;s connect
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="max-w-prose text-pretty text-[#475569] dark:text-[#94A3B8]">
              Frontend-only contact UI. Use email/phone buttons to reach out, or copy details with one click.
            </p>
          </Reveal>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <Reveal delay={0.15}>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#06B6D4]/15 text-[#06B6D4]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#A0AEC0]">
                        Email
                      </p>
                      <a
                        href={`mailto:${contact.email}`}
                        className="text-sm font-semibold text-[#0F172A] underline-offset-4 hover:underline dark:text-[#E2E8F0]"
                      >
                        {contact.email}
                      </a>
                    </div>
                  </div>
                  <CopyButton value={contact.email} copiedLabel="Email copied" />
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#6366F1]/15 text-[#6366F1]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#A0AEC0]">
                        Phone
                      </p>
                      <a
                        href={`tel:${contact.phone.replace(/\s/g, "")}`}
                        className="text-sm font-semibold text-[#0F172A] underline-offset-4 hover:underline dark:text-[#E2E8F0]"
                      >
                        {contact.phone}
                      </a>
                    </div>
                  </div>
                  <CopyButton value={contact.phone} copiedLabel="Phone copied" />
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.25}>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 shadow-sm backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F59E0B]/15 text-[#F59E0B]">
                  <MapPin className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#A0AEC0]">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
                    {contact.location}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-sm backdrop-blur dark:bg-black/20">
            <p className="text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">Social</p>
            <div className="mt-4 flex flex-wrap gap-3">
              {socials.map(({ name, href, Icon }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-[#0F172A] transition hover:bg-white/10 hover:border-[#6366F1]/40 dark:text-[#E2E8F0]"
                >
                  <Icon className="h-5 w-5 text-[#6366F1]" />
                  {name}
                </a>
              ))}
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B] dark:text-[#A0AEC0]">
                Quick action
              </p>
              <a
                href={`mailto:${contact.email}?subject=Portfolio%20Inquiry`}
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#6366F1] px-5 py-3 text-sm font-semibold text-white transition hover:brightness-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6366F1]/50"
              >
                Email me
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

