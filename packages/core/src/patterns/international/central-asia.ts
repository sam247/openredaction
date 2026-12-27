/**
 * Central Asian National IDs
 * Government identification numbers for Central Asian countries
 */

import type { PIIPattern } from "../../types";
import { validateKazakhstanIIN } from "../../validators";

/**
 * Kazakhstan Individual Identification Number (IIN / ИИН / ЖСН) — 12 digits.
 * Ministry of Internal Affairs Order No. 521 of 29 June 2023 (No. 32942),
 * paragraph 2: 12 digits with a 12th check digit (two-cycle mod 11; second
 * weights 3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 2). The first weights 1-11 and the
 * rule that a number giving 10 in both cycles is not used are printed in the
 * 2003 national-register programme (Government Decree No. 565 of 11 June
 * 2003, section 5, as amended by Government Decree No. 352 of 30 April 2007).
 * The link to birth date and sex was removed in 2013, so no date check is
 * applied. Matches the official abbreviations IIN (English), ИИН (Russian,
 * recognised by the Law on National Registers of Identification Numbers) and
 * ЖСН (Kazakh) followed by 12 digits on the same line; value boundaries
 * reject attached longer numbers and labels or values split across lines.
 */
export const KAZAKHSTAN_IIN: PIIPattern = {
  type: "KAZAKHSTAN_IIN",
  regex:
    /(?<![\p{L}\p{N}_])(?:IIN|ИИН|ЖСН)(?:[^\S\r\n]|-)?(?:NO\.?|NUM|NUMBER)?(?:[^\S\r\n]|-)?[:#№]?[^\S\r\n]*(\d{12})(?![\p{L}\p{N}_-])(?![^\S\r\n]*(?:-[^\S\r\n]*)?\d)/giu,
  placeholder: "[KZ_IIN_{n}]",
  priority: 90,
  severity: "high",
  description: "Kazakhstan Individual Identification Number (IIN, 12 digits)",
  validator: (value: string, context: string) => {
    if (!validateKazakhstanIIN(value)) {
      return false;
    }

    return /kazakh|kazakhstan|\biin\b|иин|жсн|individual\s?identification/i.test(
      context,
    );
  },
};

/**
 * Uzbekistan Passport Number
 * Format: 2 letters + 7 digits (e.g., AA1234567)
 */
export const UZBEKISTAN_PASSPORT: PIIPattern = {
  type: "UZBEKISTAN_PASSPORT",
  regex: /\b([A-Z]{2}\d{7})\b/g,
  placeholder: "[UZ_PASSPORT_{n}]",
  priority: 90,
  severity: "high",
  description: "Uzbekistan Passport Number",
  validator: (value: string, context: string) => {
    if (value.length !== 9) return false;

    return /uzbek|uzbekistan|passport|pasport/i.test(context);
  },
};

/**
 * Uzbekistan Tax ID (STIR)
 * Format: 9 digits
 */
export const UZBEKISTAN_STIR: PIIPattern = {
  type: "UZBEKISTAN_STIR",
  regex: /\bSTIR[-\s]?(?:NO|NUM|NUMBER)?[-\s]?[:#]?\s*(\d{9})\b/gi,
  placeholder: "[UZ_STIR_{n}]",
  priority: 90,
  severity: "high",
  description: "Uzbekistan Tax ID (STIR)",
  validator: (value: string, context: string) => {
    if (value.length !== 9) return false;

    return /uzbek|uzbekistan|stir|tax|inn|soliq/i.test(context);
  },
};

/**
 * Kyrgyzstan Personal ID Number (PIN)
 * Format: 14 digits
 */
export const KYRGYZSTAN_PIN: PIIPattern = {
  type: "KYRGYZSTAN_PIN",
  regex: /\bPIN[-\s]?(?:NO|NUM|NUMBER)?[-\s]?[:#]?\s*(\d{14})\b/gi,
  placeholder: "[KG_PIN_{n}]",
  priority: 90,
  severity: "high",
  description: "Kyrgyzstan Personal ID Number (PIN)",
  validator: (value: string, context: string) => {
    if (value.length !== 14) return false;

    return /kyrgyz|kyrgyzstan|pin|личный|номер/i.test(context);
  },
};

/**
 * Tajikistan National ID
 * Format: Varies, typically 9-10 digits
 */
export const TAJIKISTAN_NATIONAL_ID: PIIPattern = {
  type: "TAJIKISTAN_NATIONAL_ID",
  regex: /\b(?:TAJIK|TJ)[-\s]?(?:ID|NATIONAL\s?ID)[-\s]?[:#]?\s*(\d{9,10})\b/gi,
  placeholder: "[TJ_ID_{n}]",
  priority: 85,
  severity: "high",
  description: "Tajikistan National ID",
  validator: (value: string, context: string) => {
    const len = value.length;
    if (len !== 9 && len !== 10) return false;

    return /tajik|tajikistan|national\s?id|identity/i.test(context);
  },
};

/**
 * Turkmenistan Passport Number
 * Format: 1 letter + 7 digits (e.g., A1234567)
 */
export const TURKMENISTAN_PASSPORT: PIIPattern = {
  type: "TURKMENISTAN_PASSPORT",
  regex: /\b([A-Z]\d{7})\b/g,
  placeholder: "[TM_PASSPORT_{n}]",
  priority: 90,
  severity: "high",
  description: "Turkmenistan Passport Number",
  validator: (value: string, context: string) => {
    if (value.length !== 8) return false;

    return /turkmen|turkmenistan|passport|pasport/i.test(context);
  },
};

export const centralAsiaPatterns: PIIPattern[] = [
  KAZAKHSTAN_IIN,
  UZBEKISTAN_PASSPORT,
  UZBEKISTAN_STIR,
  KYRGYZSTAN_PIN,
  TAJIKISTAN_NATIONAL_ID,
  TURKMENISTAN_PASSPORT,
];
