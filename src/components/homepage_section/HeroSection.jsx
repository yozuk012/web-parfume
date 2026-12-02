// src/components/homepage_section/HeroSection.jsx
// Server Component murni — tidak ada state/effect, hanya render UI dari data.

import { BsArrowUpRight, BsArrowDownRight } from "react-icons/bs";
import Image from "next/image";
import { heroSlides } from "@/lib/data-mockups";

// Pemetaan nama ikon dari data ke komponen react-icons/bs.
const heroIcons = {
  BsArrowUpRight,
  BsArrowDownRight,
};

export default function HeroSection() {
  const hero = heroSlides[0];

  const PrimaryIcon = heroIcons[hero.primaryAction.iconName] ?? BsArrowUpRight;
  const SecondaryIcon =
    heroIcons[hero.secondaryAction.iconName] ?? BsArrowDownRight;

  return (
    <section
      id="home"
      className="pt-[44px] pb-[88px] max-[767px]:pt-[26px] max-[767px]:pb-[60px]"
    >
      <div className="mx-auto grid w-[min(1240px,calc(100%-48px))] grid-cols-1 items-center gap-[34px] md:grid-cols-[minmax(0,1fr)_minmax(300px,0.88fr)] md:gap-[38px] lg:grid-cols-[minmax(0,1fr)_minmax(360px,0.92fr)] lg:gap-[clamp(36px,7vw,104px)] max-[767px]:w-[min(560px,calc(100%-32px))] max-[380px]:w-[calc(100%-28px)]">
        {/* ===== KOLOM KIRI: Hero Copy ===== */}
        <div className="pt-7 pb-4 max-[767px]:pt-2 max-[767px]:pb-0">
          {/* Eyebrow dengan garis bronze via ::before */}
          <span className="inline-flex items-center gap-3 text-[11px] uppercase tracking-[0.12em] text-taupe before:h-px before:w-8 before:bg-bronze before:content-['']">
            {hero.eyebrow}
          </span>

          {/* Judul dengan mask-reveal animation per baris */}
          <h1 className="mt-[27px] mb-6 max-w-[690px] font-editorial text-[clamp(3.1rem,6vw,5.35rem)] font-medium leading-[0.98] tracking-[-2px] max-[1023px]:text-[clamp(3rem,7vw,4.6rem)] max-[767px]:mt-[21px] max-[767px]:text-[clamp(3rem,13vw,4.4rem)] max-[767px]:tracking-[-1.4px]">
            {hero.title.map((line, index) => (
              <span key={line} className="title-mask">
                <span
                  className="title-line"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  {line}
                </span>
              </span>
            ))}
          </h1>

          {/* Deskripsi */}
          <p className="max-w-[460px] text-[16px] leading-[1.75] text-taupe max-[767px]:max-w-full max-[767px]:text-[15px]">
            {hero.description}
          </p>

          {/* Tombol aksi */}
          <div className="mt-[34px] flex flex-wrap items-center gap-[25px] max-[767px]:mt-[25px] max-[767px]:gap-[18px]">
            <a
              href={hero.primaryAction.href}
              className="inline-flex min-h-[54px] items-center justify-center gap-[18px] border border-obsidian bg-obsidian px-[25px] text-[13px] text-white transition-[transform,background-color,border-color] duration-150 hover:border-bronze hover:bg-bronze active:scale-[0.98] motion-reduce:active:scale-100"
            >
              {hero.primaryAction.label}
              <PrimaryIcon size={16} aria-hidden="true" />
            </a>

            <a
              href={hero.secondaryAction.href}
              className="inline-flex min-h-[48px] items-center gap-3 border-b border-sand px-1 text-[13px] text-obsidian transition-colors hover:border-bronze"
            >
              {hero.secondaryAction.label}
              <SecondaryIcon size={16} aria-hidden="true" />
            </a>
          </div>

          {/* Footnote */}
          <div className="mt-[74px] flex items-center gap-[18px] text-[11px] tracking-[0.06em] text-taupe max-[767px]:mt-10">
            <span className="text-bronze">{hero.footnote.index}</span>
            <span>{hero.footnote.text}</span>
          </div>
        </div>

        {/* ===== KOLOM KANAN: Hero Visual ===== */}
        <div className="relative w-full max-w-[570px] justify-self-end max-[767px]:w-[calc(100%-18px)]">
          <figure className="group relative m-0 aspect-[4/5] overflow-hidden bg-limestone">
            <Image
              src={hero.image}
              alt={hero.imageAlt}
              fill
              sizes="(max-width: 380px) calc(100vw - 46px), (max-width: 767px) calc(100vw - 50px), (max-width: 1240px) 48vw, 570px"
              preload
              className="object-cover transition-transform duration-[350ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
            />
          </figure>

          {/* Caption mengambang di kiri bawah frame */}
          <div className="absolute -left-8 bottom-7 max-w-[190px] border border-sand bg-alabaster px-5 py-[17px] max-[767px]:-left-[18px] max-[767px]:bottom-[18px] max-[767px]:max-w-[160px] max-[767px]:px-4 max-[767px]:py-[14px]">
            <strong className="block font-editorial text-[25px] font-medium leading-[1.1] text-obsidian">
              {hero.caption}
            </strong>
            <span className="mt-[7px] block text-[10px] leading-[1.5] text-taupe">
              {hero.captionDescription}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}