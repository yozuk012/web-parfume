import { footerSection } from "@/lib/data-mockups";

export default function FooterSection() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-obsidian pt-[52px] pb-[28px] text-[#F8F6F1]">
      <div className="mx-auto w-[min(1240px,calc(100%-48px))] max-[767px]:w-[min(560px,calc(100%-32px))] max-[380px]:w-[calc(100%-28px)]">
        {/* ===== FOOTER TOP — border-bottom ada di sini ===== */}
        <div className="flex flex-col items-start justify-between gap-[26px] border-b border-alabaster/20 pb-[44px] md:flex-row md:gap-10">
          {/* Brand information */}
          <div>
            <a
              href="#home"
              aria-label={`${footerSection.brandName}, beranda`}
              className="inline-flex items-center gap-3 whitespace-nowrap font-editorial text-[27px] font-semibold leading-none tracking-[-0.5px] text-[#F8F6F1] max-[767px]:gap-[9px] max-[767px]:text-[24px] max-[380px]:text-[22px]"
            >
              <span className="grid h-[27px] w-[27px] shrink-0 place-items-center rounded-full border border-[#B99C75] font-editorial text-[14px] font-medium leading-none text-[#B99C75]">
                {footerSection.brandInitial}
              </span>
              <span>{footerSection.brandName}</span>
            </a>

            {/* Footer copy — max-w 300px, font 12px, margin default p (12px) */}
            <p className="mt-[12px] mb-[12px] max-w-[300px] text-[12px] leading-[1.65] text-[#C8C2B9]">
              {footerSection.description}
            </p>
          </div>

          {/* Footer navigation — HORIZONTAL wrap, bukan kolom vertikal */}
          <nav
            aria-label="Navigasi footer"
            className="flex flex-wrap gap-[22px] text-[12px] text-[#E2DDD5]"
          >
            {footerSection.links.map((link) => (
              <a key={link.href} href={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* ===== FOOTER BOTTOM ===== */}
        <div className="flex flex-col justify-between gap-[10px] pt-[22px] text-[10px] leading-[1.65] text-[#BCB6AD] md:flex-row md:gap-6">
          <span>
            © {currentYear} {footerSection.brandName}. {footerSection.copyrightText}
          </span>

          <span>
            {footerSection.disclaimer}{" "}
            {footerSection.photoCredit && (
              <>
                Foto:{" "}
                <a
                  href={footerSection.photoCredit.url}
                  target="_blank"
                  rel="noreferrer"
                  className="underline underline-offset-[3px]"
                >
                  {footerSection.photoCredit.label}
                </a>
                .
              </>
            )}
          </span>
        </div>
      </div>
    </footer>
  );
}