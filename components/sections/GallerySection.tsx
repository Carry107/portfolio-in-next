import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { galleryImages } from "@/lib/gallery";

export function GallerySection() {
  return (
    <section id="gallery" className="scroll-mt-24 mx-auto max-w-6xl px-4 py-14 sm:py-20">
      <Reveal>
        <p className="text-sm font-semibold tracking-wider text-[#6366F1]">GALLERY</p>
        <h2 className="mt-2 text-3xl font-semibold text-[#0F172A] dark:text-[#E2E8F0]">
          Moments from my everyday
        </h2>
      </Reveal>

      <div className="mt-10 columns-1 gap-4 sm:columns-2 lg:columns-3">
        {galleryImages.map((img, idx) => (
          <Reveal key={img.src} delay={idx * 0.05} className="mb-4 break-inside-avoid">
            <div className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 shadow-sm backdrop-blur">
              <Image
                src={img.src}
                alt={img.alt}
                width={900}
                height={700}
                loading="lazy"
                className="h-auto w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

