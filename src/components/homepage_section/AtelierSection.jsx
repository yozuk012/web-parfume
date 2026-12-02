import { atelierSection } from "@/lib/data-mockups";

export default function AtelierSection() {
  return (
    <section
      id="atelier"
      aria-labelledby="atelier-title"
      className="pt-[86px] pb-[96px] max-[767px]:pt-[62px] max-[767px]:pb-[70px]"
    >
      <div className="mx-auto w-[min(1240px,calc(100%-48px))] max-[767px]:w-[min(560px,calc(100%-32px))] max-[380px]:w-[calc(100%-28px)]">
        <div className="grid grid-cols-1 items-start gap-[30px] md:grid-cols-[0.85fr_1.15fr] md:gap-[clamp(40px,8vw,120px)]">
          {/* ===== KOLOM KIRI: Eyebrow + Title ===== */}
          <div>
            {/* Section Index — persis class .section-index di HTML asli */}
            <span className="block font-editorial text-[15px] font-medium leading-none text-bronze">
              {atelierSection.sectionNumber} — {atelierSection.sectionLabel}
            </span>

            {/* Craft Title — tanpa margin (h2 di asli juga margin:0) */}
            <h2
              id="atelier-title"
              className="mt-0 max-w-[500px] font-editorial text-[clamp(2.8rem,5vw,4.8rem)] font-medium leading-[0.98] tracking-[-1px] text-obsidian max-[767px]:text-[3.3rem]"
            >
              {atelierSection.title}
            </h2>
          </div>

          {/* ===== KOLOM KANAN: Description + Principles ===== */}
          <div>
            {/* Craft Copy — font 14px, tidak ada breakpoint tambahan */}
            <p className="max-w-[620px] text-[14px] leading-[1.85] text-taupe">
              {atelierSection.description}
            </p>

            {/* Craft Principles — persis class .craft-principles */}
            <div className="mt-[30px] border-t border-sand">
              {atelierSection.principles.map((principle) => (
                <article
                  key={principle.number}
                  className="grid grid-cols-[52px_1fr] gap-[18px] border-b border-sand py-[19px]"
                >
                  {/* Nomor prinsip */}
                  <span
                    className="font-editorial text-[17px] font-medium leading-none text-bronze"
                    aria-hidden="true"
                  >
                    {principle.number}
                  </span>

                  {/* Judul + deskripsi prinsip */}
                  <div>
                    <h3 className="font-editorial text-[24px] font-medium leading-none text-obsidian">
                      {principle.title}
                    </h3>
                    <p className="mt-[6px] text-[12px] leading-[1.65] text-taupe">
                      {principle.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}