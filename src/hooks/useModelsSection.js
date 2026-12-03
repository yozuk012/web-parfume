"use client";

import { useMemo } from "react";

import { modelsSection } from "@/lib/data-mockups";
import {
  createSectionTitleId,
  getModelCardMobileClass,
  getModelCardSizeClass,
  getModelImageSizes,
  normalizeModels,
} from "@/lib/models-section-utils";

export default function useModelsSection() {
  const sectionData = useMemo(() => {
    const {
      id = "models",
      sectionNumber = "05",
      sectionLabel = "Wajah Maison",
      title = "",
      description = "",
      models = [],
      note = "",
      action = {},
    } = modelsSection ?? {};
    const normalizedModels = normalizeModels(models);
    const preparedModels = normalizedModels.map((model, index) => ({
      ...model,
      index,
      cardSizeClass: getModelCardSizeClass(index),
      mobileSizeClass: getModelCardMobileClass(index),
      imageSizes: getModelImageSizes(index),
      isFeatured: index === 0,
    }));

    const safeAction = {
      label:
        typeof action?.label === "string"
          ? action.label
          : "Temukan karakter aroma Anda",
      href: typeof action?.href === "string" ? action.href : "#boutique",
      iconName:
        typeof action?.iconName === "string"
          ? action.iconName
          : "BsArrowDownRight",
    };

    return {
      id,
      sectionNumber,
      sectionLabel,
      title,
      description,
      note,
      action: safeAction,
      titleId: createSectionTitleId(id),
      models: preparedModels,
      hasModels: preparedModels.length > 0,
    };
  }, []);

  return sectionData;
}