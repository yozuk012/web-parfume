"use client";

import { useInView } from "@/hooks/useInView";
import { brandPhilosophy } from "@/lib/data-mockups";

export default function BrandPhilosophy() {
  const { ref, isInView } = useInView({
    threshold: 0.2,
    rootMargin: "0px 0px -40px 0px",
  });

  return (
    <section
      ref={ref}
      aria-labelledby="brand-philosophy-title"
      className="border-t border-sand pt-[76px] pb-[84px] max-[767px]:pt-[54px] max-[767px]:pb-[62px]"
    >
      <div className="mx-auto grid w-[min(1240px,calc(100%-48px))] grid-cols-1 items-start gap-[22px] md:grid-cols-[0.72fr_1.28fr] md:gap-[60px] max-[767px]:w-[min(560px,calc(100%-32px))] max-[380px]:w-[calc(100%-28px)]">
        {/* Index */}
        <div className="pt-2 max-[767px]:pt-0">
          <span className="font-editorial text-[15px] font-medium leading-none text-bronze">
            {brandPhilosophy.sectionNumber} — {brandPhilosophy.sectionLabel}
          </span>
        </div>

        {/* Content dengan animasi reveal */}
        <div
          className={`transition-[opacity,transform] duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${
            isInView ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
          }`}
        >
          <h2
            id="brand-philosophy-title"
            className="max-w-[820px] font-editorial text-[clamp(2.3rem,4.2vw,4.1rem)] font-medium leading-[1.08] tracking-[-0.8px] text-obsidian max-[767px]:text-[clamp(2.35rem,10vw,3.3rem)]"
          >
            {brandPhilosophy.title}
          </h2>

          <p className="mt-[25px] max-w-[660px] text-[15px] leading-[1.8] text-taupe max-[767px]:mt-5 max-[767px]:text-[14px]">
            {brandPhilosophy.description}
          </p>
        </div>
      </div>
    </section>
  );
}