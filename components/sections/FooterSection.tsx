import { FaGithub, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

const socials = [
  { name: "GitHub", href: "#", Icon: FaGithub },
  { name: "LinkedIn", href: "#", Icon: FaLinkedin },
  { name: "Twitter", href: "#", Icon: FaTwitter },
  { name: "Instagram", href: "#", Icon: FaInstagram },
];

export function FooterSection() {
  return (
    <footer className="mt-14 border-t border-white/10 bg-white/5 backdrop-blur">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <p className="text-sm font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
              © 2026 Vikas Vishwakarma. All rights reserved.
            </p>
            <p className="text-xs text-[#64748B] dark:text-[#A0AEC0]">
              Built with Next.js, Tailwind, Framer Motion, and GSAP.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {socials.map(({ name, href, Icon }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-[#0F172A] transition hover:bg-white/10 dark:text-[#E2E8F0]"
                aria-label={name}
              >
                <Icon className="h-5 w-5 text-[#6366F1]" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

