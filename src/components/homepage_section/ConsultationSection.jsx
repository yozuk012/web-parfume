"use client";

// src/components/homepage_section/ConsultationSection.jsx

import { BsArrowUpRight } from "react-icons/bs";
import { useConsultationForm } from "@/hooks/useConsultationForm";
import { consultationSection } from "@/lib/data-mockups";

// SVG dropdown arrow — padanan background-image di HTML asli
const selectArrowStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='%23595650' stroke-width='2'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
  backgroundRepeat: "no-repeat",
  backgroundPosition: "right 15px center",
  paddingRight: "40px",
  appearance: "none",
};

// Class dasar untuk semua input & select (persis HTML asli)
const fieldBaseClass =
  "w-full min-h-[52px] rounded-none border bg-alabaster px-[14px] py-3 text-[16px] text-obsidian transition-colors focus:border-bronze focus:outline-none";
const fieldValidBorder = "border-[#C9C2B6]";
const fieldInvalidBorder = "border-[#9B3F36]";

// Helper untuk generate class berdasarkan status error.
const getInputClasses = (fieldName, errors) =>
  `${fieldBaseClass} ${errors[fieldName] ? fieldInvalidBorder : fieldValidBorder}`;

export default function ConsultationSection() {
  const {
    formData,
    errors,
    feedback,
    handleChange,
    handleBlur,
    handleSubmit,
  } = useConsultationForm();

  return (
    <section
      id="boutique"
      aria-labelledby="consultation-title"
      className="bg-limestone pt-[86px] pb-[96px] max-[767px]:pt-[62px] max-[767px]:pb-[70px]"
    >
      <div className="mx-auto grid w-[min(1240px,calc(100%-48px))] grid-cols-1 gap-[30px] md:grid-cols-[0.82fr_1.18fr] md:gap-[clamp(44px,8vw,120px)] max-[767px]:w-[min(560px,calc(100%-32px))] max-[380px]:w-[calc(100%-28px)]">
        {/* ===== KOLOM KIRI: Boutique Intro ===== */}
        <div>
          {/* Section Index — persis class .section-index */}
          <span className="block font-editorial text-[15px] font-medium leading-none text-bronze">
            {consultationSection.sectionNumber} — {consultationSection.sectionLabel}
          </span>

          <h2
            id="consultation-title"
            className="mt-0 max-w-[520px] font-editorial text-[clamp(2.7rem,5vw,4.6rem)] font-medium leading-[0.98] tracking-[-1px] text-obsidian max-[767px]:text-[3.3rem]"
          >
            {consultationSection.title}
          </h2>

          <p className="mt-5 max-w-[410px] text-[14px] leading-[1.8] text-taupe">
            {consultationSection.description}
          </p>

          {/* Appointment Note — persis class .appointment-note */}
          <div className="mt-10 border-t border-[#D4CDC2] pt-[22px]">
            <strong className="block font-editorial text-[24px] font-medium leading-none text-obsidian">
              {consultationSection.appointmentTitle}
            </strong>
            <span className="mt-2 block text-[12px] leading-[1.7] text-taupe">
              {consultationSection.appointmentDescription}
            </span>
          </div>
        </div>

        {/* ===== KOLOM KANAN: Form Konsultasi ===== */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-x-[18px] md:gap-y-5 max-[767px]:gap-[15px]"
        >
          {/* Nama */}
          <div className="min-w-0">
            <label
              htmlFor="consultation-name"
              className="mb-2 block text-[12px] font-semibold text-obsidian"
            >
              {consultationSection.fields.name.label} <span aria-hidden="true">*</span>
            </label>

            <input
              id="consultation-name"
              name="name"
              type="text"
              required
              autoComplete="name"
              maxLength={70}
              placeholder={consultationSection.fields.name.placeholder}
              value={formData.name}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.name)}
              aria-describedby="consultation-name-error"
              className={getInputClasses("name", errors)}
            />

            <span
              id="consultation-name-error"
              className="mt-[5px] block min-h-[18px] text-[11px] text-[#8F332C]"
              aria-live="polite"
            >
              {errors.name}
            </span>
          </div>

          {/* Nomor telepon */}
          <div className="min-w-0">
            <label
              htmlFor="consultation-phone"
              className="mb-2 block text-[12px] font-semibold text-obsidian"
            >
              {consultationSection.fields.phone.label} <span aria-hidden="true">*</span>
            </label>

            <input
              id="consultation-phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              inputMode="tel"
              maxLength={40}
              placeholder={consultationSection.fields.phone.placeholder}
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.phone)}
              aria-describedby="consultation-phone-error"
              className={getInputClasses("phone", errors)}
            />

            <span
              id="consultation-phone-error"
              className="mt-[5px] block min-h-[18px] text-[11px] text-[#8F332C]"
              aria-live="polite"
            >
              {errors.phone}
            </span>
          </div>

          {/* Pilihan konsultasi */}
          <div className="min-w-0">
            <label
              htmlFor="consultation-boutique"
              className="mb-2 block text-[12px] font-semibold text-obsidian"
            >
              {consultationSection.fields.boutique.label} <span aria-hidden="true">*</span>
            </label>

            <select
              id="consultation-boutique"
              name="boutique"
              required
              value={formData.boutique}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.boutique)}
              aria-describedby="consultation-boutique-error"
              className={getInputClasses("boutique", errors)}
              style={selectArrowStyle}
            >
              <option value="">
                {consultationSection.fields.boutique.placeholder}
              </option>

              {consultationSection.fields.boutique.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <span
              id="consultation-boutique-error"
              className="mt-[5px] block min-h-[18px] text-[11px] text-[#8F332C]"
              aria-live="polite"
            >
              {errors.boutique}
            </span>
          </div>

          {/* Preferensi aroma */}
          <div className="min-w-0">
            <label
              htmlFor="consultation-preference"
              className="mb-2 block text-[12px] font-semibold text-obsidian"
            >
              {consultationSection.fields.preference.label} <span aria-hidden="true">*</span>
            </label>

            <select
              id="consultation-preference"
              name="preference"
              required
              value={formData.preference}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={Boolean(errors.preference)}
              aria-describedby="consultation-preference-error"
              className={getInputClasses("preference", errors)}
              style={selectArrowStyle}
            >
              <option value="">
                {consultationSection.fields.preference.placeholder}
              </option>

              {consultationSection.fields.preference.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>

            <span
              id="consultation-preference-error"
              className="mt-[5px] block min-h-[18px] text-[11px] text-[#8F332C]"
              aria-live="polite"
            >
              {errors.preference}
            </span>
          </div>

          {/* Form Submit Row — persis class .form-submit-row */}
          <div className="mt-1 flex flex-col items-stretch gap-[18px] md:col-span-2 md:flex-row md:items-center md:flex-wrap">
            <button
              type="submit"
              className="inline-flex min-h-[54px] w-full items-center justify-center gap-[18px] border border-obsidian bg-obsidian px-6 text-[13px] text-white transition-all duration-200 active:scale-[0.98] motion-reduce:active:scale-100 hover:border-bronze hover:bg-bronze md:w-auto"
            >
              {consultationSection.submitLabel}
              <BsArrowUpRight size={18} aria-hidden="true" />
            </button>

            <p className="text-[11px] leading-relaxed text-taupe">
              {consultationSection.helperText}
            </p>
          </div>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className="text-[14px] text-bronze md:col-span-2"
            >
              {feedback}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}