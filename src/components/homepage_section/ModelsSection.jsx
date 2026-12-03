// src/components/homepage_section/ModelsSection.jsx

"use client";

import Image from "next/image";
import { BsArrowDownRight } from "react-icons/bs";

import useModelsSection from "@/hooks/useModelsSection";
import { combineClasses } from "@/lib/models-section-utils";

/**
 * Daftar ikon yang boleh digunakan oleh ModelsSection.
 *
 * Nama ikon tetap berasal dari data-mockups.js,
 * sedangkan komponen aktual berasal dari react-icons.
 */
const iconComponents = {
  BsArrowDownRight,
};

/**
 * Komponen kecil untuk merender ikon berdasarkan iconName.
 */
function DynamicIcon({
  iconName,
  className = "",
}) {
  const IconComponent = iconComponents[iconName];

  if (!IconComponent) {
    return null;
  }

  return (
    <IconComponent
      aria-hidden="true"
      focusable="false"
      className={className}
    />
  );
}

/**
 * Komponen presentasional untuk satu kartu foto model.
 *
 * Semua aturan ukuran sudah disiapkan oleh useModelsSection.
 */
function ModelCard({ model }) {
  return (
    <figure
      className={combineClasses(
        "group relative m-0 overflow-hidden",
        "bg-[#272522]",
        model.cardSizeClass,
        model.mobileSizeClass
      )}
    >
      <Image
        src={model.image}
        alt={model.imageAlt ?? ""}
        fill
        sizes={model.imageSizes}
        className={combineClasses(
          "object-cover",
          "saturate-[0.72] contrast-[1.03]",
          "transition-[transform,filter]",
          "duration-[420ms]",
          "ease-[cubic-bezier(0.16,1,0.3,1)]",
          "motion-safe:group-hover:scale-[1.035]",
          "motion-safe:group-hover:saturate-[0.9]",
          "motion-safe:group-hover:contrast-[1.04]"
        )}
      />

      {/* Overlay gelap agar caption tetap terbaca. */}
      <div
        aria-hidden="true"
        className={combineClasses(
          "pointer-events-none absolute inset-0",
          "bg-gradient-to-t",
          "from-[rgba(20,20,20,0.82)]",
          "via-[rgba(20,20,20,0.15)]",
          "to-transparent"
        )}
      />

      <figcaption
        className={combineClasses(
          "absolute inset-x-0 bottom-0 z-10",
          "px-5 pb-5 pt-12",
          "text-white",
          "max-md:px-4 max-md:pb-4"
        )}
      >
        {model.fragranceFamily ? (
          <span
            className={combineClasses(
              "mb-2 block",
              "font-sans text-[9px] font-medium",
              "uppercase tracking-[0.22em]",
              "text-[#c8b89e]",
              "md:hidden"
            )}
          >
            {model.fragranceFamily}
          </span>
        ) : null}

        <strong
          className={combineClasses(
            "block font-editorial",
            "text-[27px] font-medium leading-[1.05]",
            "max-md:text-[21px]"
          )}
        >
          {model.title}
        </strong>

        <span
          className={combineClasses(
            "mt-[7px] block",
            "max-w-[280px]",
            "font-sans text-[11px] leading-[1.5]",
            "text-[#ddd6cc]",
            "max-md:text-[10px]"
          )}
        >
          {model.description}
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * Header section Wajah Maison.
 */
function ModelsSectionHeader({
  sectionNumber,
  sectionLabel,
  title,
  description,
  titleId,
}) {
  return (
    <header
      className={combineClasses(
        "mb-[38px]",
        "flex items-end justify-between gap-8",
        "max-md:mb-7 max-md:block"
      )}
    >
      <div className="min-w-0">
        <span
          className={combineClasses(
            "mb-3 block",
            "font-editorial text-[15px]",
            "font-medium leading-none",
            "text-[#b99c75]"
          )}
        >
          {sectionNumber} — {sectionLabel}
        </span>

        <h2
          id={titleId}
          className={combineClasses(
            "m-0 max-w-[780px]",
            "font-editorial",
            "text-[clamp(2.45rem,4.5vw,4.25rem)]",
            "font-medium leading-none",
            "tracking-[-1px]",
            "max-md:max-w-none",
            "max-md:text-[clamp(2.5rem,11vw,3.5rem)]"
          )}
        >
          {title}
        </h2>
      </div>

      <p
        className={combineClasses(
          "m-0 max-w-[330px]",
          "font-sans text-sm leading-[1.7]",
          "text-[#c8c2b9]",
          "max-md:mt-[15px]"
        )}
      >
        {description}
      </p>
    </header>
  );
}

/**
 * Galeri foto model.
 */
function ModelsGallery({ models }) {
  if (!models.length) {
    return null;
  }

  return (
    <div
      className={combineClasses(
        "grid w-full max-w-[1040px]",
        "grid-cols-[1.15fr_0.85fr_0.85fr]",
        "items-end gap-4",
        "max-md:max-w-none",
        "max-md:grid-cols-2",
        "max-md:gap-3"
      )}
    >
      {models.map((model) => (
        <ModelCard
          key={model.id}
          model={model}
        />
      ))}
    </div>
  );
}

/**
 * Footer section berisi catatan dan CTA konsultasi.
 */
function ModelsSectionFooter({
  note,
  action,
}) {
  return (
    <footer
      className={combineClasses(
        "mt-7 flex justify-between gap-8",
        "border-t border-white/20 pt-5",
        "font-sans text-[11px] leading-[1.65]",
        "text-[#c8c2b9]",
        "max-md:flex-col max-md:gap-3"
      )}
    >
      <p className="m-0 max-w-[560px]">
        {note}
      </p>

      <a
        href={action.href}
        className={combineClasses(
          "group inline-flex w-fit items-center gap-2",
          "border-b border-white/50 pb-1",
          "text-white",
          "transition-colors duration-200",
          "hover:border-[#b99c75]",
          "hover:text-[#b99c75]",
          "focus-visible:outline",
          "focus-visible:outline-2",
          "focus-visible:outline-offset-4",
          "focus-visible:outline-[#8c6d46]"
        )}
      >
        <span>{action.label}</span>

        <DynamicIcon
          iconName={action.iconName}
          className={combineClasses(
            "text-sm",
            "transition-transform duration-200",
            "group-hover:translate-x-0.5",
            "group-hover:translate-y-0.5"
          )}
        />
      </a>
    </footer>
  );
}

/**
 * Section utama Wajah Maison.
 *
 * Komponen ini hanya bertanggung jawab menyusun UI.
 * Data dan aturan presentasi diambil melalui useModelsSection.
 */
export default function ModelsSection() {
  const {
    id,
    sectionNumber,
    sectionLabel,
    title,
    description,
    titleId,
    models,
    note,
    action,
    hasModels,
  } = useModelsSection();

  /*
   * Jangan merender section apabila data model kosong.
   * Hal ini mencegah section gelap kosong muncul di halaman.
   */
  if (!hasModels) {
    return null;
  }

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={combineClasses(
        "scroll-mt-[92px]",
        "bg-[#141414]",
        "py-[86px] pb-[96px]",
        "text-[#f8f6f1]",
        "max-md:scroll-mt-[72px]",
        "max-md:py-[62px] max-md:pb-[70px]"
      )}
    >
      <div
        className={combineClasses(
          "mx-auto",
          "w-[calc(100%_-_48px)]",
          "max-w-[1240px]",
          "max-md:w-[calc(100%_-_32px)]"
        )}
      >
        <ModelsSectionHeader
          sectionNumber={sectionNumber}
          sectionLabel={sectionLabel}
          title={title}
          description={description}
          titleId={titleId}
        />

        <ModelsGallery models={models} />

        <ModelsSectionFooter
          note={note}
          action={action}
        />
      </div>
    </section>
  );
}