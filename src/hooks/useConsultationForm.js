"use client";

// src/hooks/useConsultationForm.js

import { useState } from "react";
import { sanitizeInput, validateField, validateForm } from "@/lib/form-validation";

const initialForm = {
  name: "",
  phone: "",
  boutique: "",
  preference: "",
};

/**
 * Custom hook untuk mengelola form konsultasi.
 * Mengelola state form, validasi, dan handlers untuk input.
 *
 * @returns {{
 *   formData: Object,
 *   errors: Object,
 *   feedback: string,
 *   handleChange: Function,
 *   handleBlur: Function,
 *   handleSubmit: Function
 * }}
 */
export function useConsultationForm() {
  const [formData, setFormData] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [feedback, setFeedback] = useState("");

  // Update nilai field saat user mengetik.
  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({ ...previous, [name]: value }));
    setFeedback("");

    // Re-validasi field jika sebelumnya ada error.
    if (errors[name]) {
      setErrors((previous) => ({
        ...previous,
        [name]: validateField(name, value),
      }));
    }
  };

  // Validasi field saat user meninggalkan input.
  const handleBlur = (event) => {
    const { name, value } = event.target;

    setErrors((previous) => ({
      ...previous,
      [name]: validateField(name, value),
    }));
  };

  // Validasi dan submit form.
  const handleSubmit = (event) => {
    event.preventDefault();

    const newErrors = validateForm(formData);
    setErrors(newErrors);

    const hasError = Object.values(newErrors).some(Boolean);

    if (hasError) {
      setFeedback("");
      const firstInvalid = Object.keys(newErrors).find((name) => newErrors[name]);
      document.getElementById(`consultation-${firstInvalid}`)?.focus();
      return;
    }

    const safeName = sanitizeInput(formData.name, 70);
    setFeedback(
      `Terima kasih, ${safeName}. Form konsultasi berhasil divalidasi.`
    );

    setFormData(initialForm);
    setErrors({});
  };

  return {
    formData,
    errors,
    feedback,
    handleChange,
    handleBlur,
    handleSubmit,
  };
}