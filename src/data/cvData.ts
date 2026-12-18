import { cvDataEn } from './cvData.en';
import { cvDataId } from './cvData.id';
import type { CVData, Language } from './types';

export * from './types';

const CV_DATA_BY_LANGUAGE: Record<Language, CVData> = {
  en: cvDataEn,
  id: cvDataId,
};

export function getCvData(language: Language): CVData {
  return CV_DATA_BY_LANGUAGE[language];
}

export const cvData: CVData = cvDataEn;
