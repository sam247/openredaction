/**
 * International PII Patterns
 * Government IDs and identification numbers for countries worldwide
 */

import type { PIIPattern } from "../types";
import {
  validateAadhaar,
  validateAustralianMedicare,
  validateJapaneseCorporateNumber,
  validateJapaneseMyNumber,
  validateSouthKoreanRRN,
} from "../validators";
import { africaPatterns } from "./international/africa";
import { centralAsiaPatterns } from "./international/central-asia";
import { easternEuropePatterns } from "./international/eastern-europe";
import { latinAmericaPatterns } from "./international/latin-america";
import { middleEastPatterns } from "./international/middle-east";
import { oceaniaPatterns } from "./international/oceania";
import { southeastAsiaPatterns } from "./international/southeast-asia";

// ==================== EUROPE ====================

/**
 * German Tax ID (Steueridentifikationsnummer)
 * Format: 11 digits with checksum
 */
export const GERMAN_TAX_ID: PIIPattern = {
  type: "GERMAN_TAX_ID",
  regex: /\b(\d{11})\b/g,
  placeholder: "[DE_TAX_ID_{n}]",
  priority: 85,
  severity: "high",
  description: "German Tax Identification Number (Steueridentifikationsnummer)",
  validator: (value: string, context: string) => {
    // Normalize separators
    const cleaned = value.replace(/[\s\u00A0.-]/g, "");

    // Must be exactly 11 digits after normalization
    if (!/^\d{11}$/.test(cleaned)) return false;

    // Must be in German/tax context
    const relevantContext = /steuer|tax|german|deutschland|finanzamt/i.test(
      context,
    );
    if (!relevantContext) return false;

    // Checksum validation (simplified - full validation is complex)
    const digits = cleaned.split("").map(Number);

    // Basic rules: exactly 11 digits, one digit appears 2 or 3 times, others max once
    const digitCounts = new Map<number, number>();
    digits.forEach((d) => {
      digitCounts.set(d, (digitCounts.get(d) || 0) + 1);
    });

    const counts = Array.from(digitCounts.values());
    const hasDoubleOrTriple = counts.some((c) => c === 2 || c === 3);
    const noQuadruple = counts.every((c) => c <= 3);

    return hasDoubleOrTriple && noQuadruple;
  },
};

/**
 * French Social Security Number (Numéro de Sécurité Sociale)
 * Format: 15 digits (1 sex + 2 year + 2 month + 2 dept + 3 commune + 3 order + 2 key)
 */
export const FRENCH_SOCIAL_SECURITY: PIIPattern = {
  type: "FRENCH_SOCIAL_SECURITY",
  regex: /\b([12]\s?\d{2}\s?\d{2}\s?\d{2}\s?\d{3}\s?\d{3}\s?\d{2})\b/g,
  placeholder: "[FR_SSN_{n}]",
  priority: 90,
  severity: "high",
  description: "French Social Security Number",
  validator: (value: string, _context: string) => {
    const cleaned = value.replace(/\s/g, "");

    // Must start with 1 or 2 (sex)
    if (!/^[12]/.test(cleaned)) return false;

    // Year (positions 2-3) should be valid
    const year = parseInt(cleaned.substring(1, 3));
    if (year > 99) return false;

    // Month (positions 4-5) should be 01-12 or special codes
    const month = parseInt(cleaned.substring(3, 5));
    if (month < 1 || month > 20) return false; // 20 allows for special codes

    return true;
  },
};

/**
 * Spanish DNI/NIE (Documento Nacional de Identidad / Número de Identidad de Extranjero)
 * Format: 8 digits + 1 letter OR Letter + 7 digits + 1 letter
 */
export const SPANISH_DNI: PIIPattern = {
  type: "SPANISH_DNI",
  regex: /\b([0-9]{8}[-\s]?[A-Z]|[XYZ][-\s]?[0-9]{7}[-\s]?[A-Z])\b/gi,
  placeholder: "[ES_DNI_{n}]",
  priority: 90,
  severity: "high",
  description: "Spanish National ID (DNI) or Foreigner ID (NIE)",
  validator: (value: string, _context: string) => {
    const cleaned = value.replace(/[-\s]/g, "").toUpperCase();
    const letters = "TRWAGMYFPDXBNJZSQVHLCKE";

    let numbers: string;
    let letter: string;

    if (/^[XYZ]/.test(cleaned)) {
      // NIE format
      numbers = cleaned.substring(1, 8);
      letter = cleaned[8];
      // Replace X, Y, Z with 0, 1, 2 for calculation
      const prefix = cleaned[0] === "X" ? "0" : cleaned[0] === "Y" ? "1" : "2";
      numbers = prefix + numbers;
    } else {
      // DNI format
      numbers = cleaned.substring(0, 8);
      letter = cleaned[8];
    }

    const num = parseInt(numbers);
    const expectedLetter = letters[num % 23];

    return letter === expectedLetter;
  },
};

/**
 * Italian Fiscal Code (Codice Fiscale)
 * Format: 16 characters (surname + name + birthdate + birthplace + checksum)
 */
export const ITALIAN_FISCAL_CODE: PIIPattern = {
  type: "ITALIAN_FISCAL_CODE",
  regex: /\b([A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z])\b/gi,
  placeholder: "[IT_CF_{n}]",
  priority: 90,
  severity: "high",
  description: "Italian Fiscal Code (Codice Fiscale)",
  validator: (value: string, _context: string) => {
    const code = value.toUpperCase();

    // Month code must be valid (A-H = Jan-Aug, L-T = Sep-Dec, skipping I)
    const monthCode = code[8];
    const validMonths = "ABCDEHLMPRST";
    if (!validMonths.includes(monthCode)) return false;

    // Day must be valid (01-31 for males, 41-71 for females)
    const day = parseInt(code.substring(9, 11));
    if ((day < 1 || day > 31) && (day < 41 || day > 71)) return false;

    // Checksum validation
    const oddMap: Record<string, number> = {
      "0": 1,
      "1": 0,
      "2": 5,
      "3": 7,
      "4": 9,
      "5": 13,
      "6": 15,
      "7": 17,
      "8": 19,
      "9": 21,
      A: 1,
      B: 0,
      C: 5,
      D: 7,
      E: 9,
      F: 13,
      G: 15,
      H: 17,
      I: 19,
      J: 21,
      K: 2,
      L: 4,
      M: 18,
      N: 20,
      O: 11,
      P: 3,
      Q: 6,
      R: 8,
      S: 12,
      T: 14,
      U: 16,
      V: 10,
      W: 22,
      X: 25,
      Y: 24,
      Z: 23,
    };

    const evenMap: Record<string, number> = {
      "0": 0,
      "1": 1,
      "2": 2,
      "3": 3,
      "4": 4,
      "5": 5,
      "6": 6,
      "7": 7,
      "8": 8,
      "9": 9,
      A: 0,
      B: 1,
      C: 2,
      D: 3,
      E: 4,
      F: 5,
      G: 6,
      H: 7,
      I: 8,
      J: 9,
      K: 10,
      L: 11,
      M: 12,
      N: 13,
      O: 14,
      P: 15,
      Q: 16,
      R: 17,
      S: 18,
      T: 19,
      U: 20,
      V: 21,
      W: 22,
      X: 23,
      Y: 24,
      Z: 25,
    };

    let sum = 0;
    for (let i = 0; i < 15; i++) {
      const char = code[i];
      sum += i % 2 === 0 ? oddMap[char] : evenMap[char];
    }

    const checkChar = String.fromCharCode(65 + (sum % 26));
    return checkChar === code[15];
  },
};

/**
 * Dutch BSN (Burgerservicenummer)
 * Format: 9 digits with checksum (11-proof)
 */
export const DUTCH_BSN: PIIPattern = {
  type: "DUTCH_BSN",
  regex: /\b(\d{9})\b/g,
  placeholder: "[NL_BSN_{n}]",
  priority: 90,
  severity: "high",
  description: "Dutch Citizen Service Number (BSN)",
  validator: (value: string, context: string) => {
    // Normalize separators
    const cleaned = value.replace(/[\s\u00A0.-]/g, "");

    // Must be exactly 9 digits after normalization
    if (!/^\d{9}$/.test(cleaned)) return false;

    // Must be in Dutch context
    const relevantContext = /bsn|dutch|netherlands|nederland|burger/i.test(
      context,
    );
    if (!relevantContext) return false;

    // 11-proof checksum
    const digits = cleaned.split("").map(Number);
    let sum = 0;
    for (let i = 0; i < 8; i++) {
      sum += digits[i] * (9 - i);
    }
    sum -= digits[8]; // Last digit is subtracted

    return sum % 11 === 0;
  },
};

/**
 * Polish PESEL
 * Format: 11 digits (birthdate + serial + sex + checksum)
 */
export const POLISH_PESEL: PIIPattern = {
  type: "POLISH_PESEL",
  regex: /\b(\d{11})\b/g,
  placeholder: "[PL_PESEL_{n}]",
  priority: 90,
  severity: "high",
  description: "Polish National Identification Number (PESEL)",
  validator: (value: string, context: string) => {
    // Normalize separators
    const cleaned = value.replace(/[\s\u00A0.-]/g, "");

    // Must be exactly 11 digits after normalization
    if (!/^\d{11}$/.test(cleaned)) return false;

    // Must be in Polish context
    const relevantContext = /pesel|polish|poland|polska/i.test(context);
    if (!relevantContext) return false;

    // Checksum validation
    const weights = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3];
    const digits = cleaned.split("").map(Number);

    let sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += digits[i] * weights[i];
    }

    const checkDigit = (10 - (sum % 10)) % 10;
    return checkDigit === digits[10];
  },
};

// ==================== ASIA-PACIFIC ====================

/**
 * Indian Aadhaar Number
 * Format: 12 digits, first digit 2-9, Verhoeff check digit (last digit).
 * Printed as three groups of four digits, sometimes with spaces (including
 * NBSP), hyphens, or no separator.
 *
 * Separators are inline ([^\S\r\n] is whitespace except line breaks); a line
 * break ends a digit group. The boundary guards are conservative: a number
 * followed by inline whitespace or a hyphen and further digits (for example a
 * year) is not matched, to avoid captures inside longer grouped numbers.
 */
export const INDIAN_AADHAAR: PIIPattern = {
  type: "INDIAN_AADHAAR",
  regex:
    /(?<!\d(?:[^\S\r\n]|-)*)\b([2-9]\d{3}(?:[^\S\r\n]|-)?\d{4}(?:[^\S\r\n]|-)?\d{4})\b(?!(?:[^\S\r\n]|-)*\d)/g,
  placeholder: "[IN_AADHAAR_{n}]",
  priority: 95,
  severity: "high",
  description: "Indian Aadhaar Number",
  validator: (value: string, context: string) => {
    if (!validateAadhaar(value)) {
      return false;
    }

    // Must be in Indian/Aadhaar context. Use a word boundary for "uid" so
    // words such as "guidance" do not unlock the pattern.
    const relevantContext =
      /aadhaar|aadhar|आधार|uidai|\buid\b|india|indian/i.test(context);
    return relevantContext;
  },
};

/**
 * Australian Medicare card number
 * Format: 8 digits, a check digit and a one-digit issue number (ADHA
 * Healthcare Identifiers Service Conformance Profile v5.1, DH-4289:2026,
 * Appendix E). The check digit is the sum of the first eight digits weighted
 * 1, 3, 7, 9, 1, 3, 7, 9 modulo 10; the first digit is 2-6 and the issue
 * number is 1-9 (Services Australia). Context requires Australia/AU or
 * Medicare. Accepts compact digits or the printed 4-5-1 single ASCII-space
 * grouping; tabs, newlines, double spaces and partial grouping are rejected.
 * The optional 11th individual reference number (IRN) is not captured.
 */
export const AUSTRALIAN_MEDICARE: PIIPattern = {
  type: "AUSTRALIAN_MEDICARE",
  regex: /\b([2-6]\d{9}|[2-6]\d{3} \d{5} \d)\b/g,
  placeholder: "[AU_MEDICARE_{n}]",
  priority: 90,
  severity: "high",
  description:
    "Australian Medicare card number (8 digits, check digit and issue number)",
  validator: (value: string, context: string) => {
    if (!validateAustralianMedicare(value)) {
      return false;
    }

    // Require an Australian or Medicare signal; the number alone is not enough.
    return /\bau\b|australia|australian|medicare/i.test(context);
  },
};

/**
 * Australian Tax File Number (TFN)
 * Format: 9 digits with checksum
 */
export const AUSTRALIAN_TFN: PIIPattern = {
  type: "AUSTRALIAN_TFN",
  regex: /\b(\d{3}\s?\d{3}\s?\d{3})\b/g,
  placeholder: "[AU_TFN_{n}]",
  priority: 95,
  severity: "high",
  description: "Australian Tax File Number",
  validator: (value: string, context: string) => {
    const cleaned = value.replace(/\s/g, "");

    // Must be in tax/Australian context
    const relevantContext = /tfn|tax.file|australian|australia/i.test(context);
    if (!relevantContext) return false;

    // Checksum validation
    const weights = [1, 4, 3, 7, 5, 8, 6, 9, 10];
    const digits = cleaned.split("").map(Number);

    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += digits[i] * weights[i];
    }

    return sum % 11 === 0;
  },
};

/**
 * Singapore NRIC/FIN
 * Format: Letter + 7 digits + checksum letter
 */
export const SINGAPORE_NRIC: PIIPattern = {
  type: "SINGAPORE_NRIC",
  regex: /\b([STFGM]\d{7}[A-Z])\b/gi,
  placeholder: "[SG_NRIC_{n}]",
  priority: 90,
  severity: "high",
  description: "Singapore NRIC/FIN",
  validator: (value: string, _context: string) => {
    const code = value.toUpperCase();
    const prefix = code[0];
    const digits = code.substring(1, 8).split("").map(Number);
    const checkLetter = code[8];

    // Weight factors
    const weights = [2, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < 7; i++) {
      sum += digits[i] * weights[i];
    }

    // Different check letter tables for different prefixes
    const stLetters = "JZIHGFEDCBA";
    const fgLetters = "XWUTRQPNMLK";
    const mLetters = "KMLKJIHGFEDCBA";

    let expectedLetter: string;
    if (prefix === "S" || prefix === "T") {
      expectedLetter = stLetters[sum % 11];
    } else if (prefix === "F" || prefix === "G") {
      expectedLetter = fgLetters[sum % 11];
    } else {
      // M
      expectedLetter = mLetters[sum % 11];
    }

    return checkLetter === expectedLetter;
  },
};

/**
 * Japanese My Number (individual number)
 * Format: 12 digits — an 11-digit number followed by a trailing check digit.
 * The check digit follows Ordinance No. 85 of 2014, Article 5 (weights
 * 6, 5, 4, 3, 2, 7, 6, 5, 4, 3, 2 from the left; remainder 0 or 1 gives 0).
 * The separate 13-digit Corporate Number has the check digit first; see
 * JAPANESE_CORPORATE_NUMBER. Shape and checksum only.
 */
export const JAPANESE_MY_NUMBER: PIIPattern = {
  type: "JAPANESE_MY_NUMBER",
  regex:
    /(?=\d)(?<![\w-])(?<!\d[^\S\r\n]*)(\d{4}[^\S\r\n]?\d{4}[^\S\r\n]?\d{4})(?![\w-])(?![^\S\r\n]*(?:-[^\S\r\n]*)?\d)/g,
  placeholder: "[JP_MY_NUMBER_{n}]",
  priority: 95,
  severity: "high",
  description: "Japanese My Number (individual number, 12 digits)",
  validator: (value: string, context: string) => {
    if (!validateJapaneseMyNumber(value)) {
      return false;
    }

    // Must be in Japanese My Number context.
    return /my[\s.-]?number|japan(?:ese)?|マイナンバー|個人番号/i.test(context);
  },
};

/**
 * Japanese Corporate Number (法人番号)
 * Format: 13 digits — a one-digit check digit followed by a 12-digit base
 * number (the reverse layout of the 12-digit My Number, whose check digit is
 * last). The check digit follows Cabinet Order No. 155 of 2014, Article 35
 * and Ministry of Finance Ordinance No. 70 of 2014, Article 2: weights
 * alternate 1, 2 from the right of the base; check digit = 9 - (sum mod 9);
 * it is always 1 to 9. The Corporate Number is a public identifier, so
 * detection requires an explicit label.
 */
export const JAPANESE_CORPORATE_NUMBER: PIIPattern = {
  type: "JAPANESE_CORPORATE_NUMBER",
  regex:
    /(?:\b(?:corporate[^\S\r\n]*number|houjin(?:[^\S\r\n]|-)?bangou)|法人番号)(?:[-:：#]|[^\S\r\n])*?(\d(?:(?:[^\S\r\n]|-)?\d{4}){3})(?![\w-])(?![^\S\r\n]*(?:-[^\S\r\n]*)?\d)/gi,
  placeholder: "[JP_CORPORATE_NUMBER_{n}]",
  priority: 85,
  severity: "medium",
  description: "Japanese Corporate Number (法人番号, 13 digits)",
  validator: (value: string, context: string) => {
    if (!validateJapaneseCorporateNumber(value)) {
      return false;
    }

    return /corporate\s*number|houjin|hojin|法人番号/i.test(context);
  },
};

/**
 * South Korean RRN (Resident Registration Number)
 * 13 digits: YYMMDD birth date, one sex/century digit and six random digits.
 * The Resident Registration Act Enforcement Rule (Article 2, amended
 * 2020-10-05) defines the 13-digit number. Since October 2020 the six digits
 * after the sex digit are random, so the former mod-11 check digit is not
 * enforced. Sex/century digits 1/2 (1900s) and 3/4 (2000s) are checked with
 * the calendar date; 5-8 (foreigner or overseas-resident numbers) are not
 * matched by this RRN pattern. Accepts compact or 6-7 hyphenated display.
 */
export const SOUTH_KOREAN_RRN: PIIPattern = {
  type: "SOUTH_KOREAN_RRN",
  regex:
    /(?=\d)(?<![\w-])(?<!\d[^\S\r\n]*)(\d{6}-?[1-4]\d{6})(?![\w-])(?![^\S\r\n]*(?:-[^\S\r\n]*)?\d)/g,
  placeholder: "[KR_RRN_{n}]",
  priority: 95,
  severity: "high",
  description: "South Korean Resident Registration Number (13 digits)",
  validator: (value: string, context: string) => {
    if (!validateSouthKoreanRRN(value)) {
      return false;
    }

    return /korea|korean|주민등록번호|\brrn\b|resident[-\s]?registration[-\s]?number/i.test(
      context,
    );
  },
};

// ==================== AMERICAS ====================

/**
 * Canadian Social Insurance Number (SIN)
 * Format: 9 digits with Luhn checksum
 */
export const CANADIAN_SIN: PIIPattern = {
  type: "CANADIAN_SIN",
  regex: /\b(\d{3}[-\s]?\d{3}[-\s]?\d{3})\b/g,
  placeholder: "[CA_SIN_{n}]",
  priority: 95,
  severity: "high",
  description: "Canadian Social Insurance Number",
  validator: (value: string, context: string) => {
    const cleaned = value.replace(/[-\s]/g, "");

    // Must be in Canadian context
    const relevantContext = /sin|social.insurance|canadian|canada/i.test(
      context,
    );
    if (!relevantContext) return false;

    // Luhn checksum validation
    const digits = cleaned.split("").map(Number);
    let sum = 0;

    for (let i = 0; i < 9; i++) {
      let digit = digits[i];
      if (i % 2 === 1) {
        digit *= 2;
        if (digit > 9) digit -= 9;
      }
      sum += digit;
    }

    return sum % 10 === 0;
  },
};

/**
 * Brazilian CPF (Cadastro de Pessoas Físicas)
 * Format: 11 digits with checksum
 */
export const BRAZILIAN_CPF: PIIPattern = {
  type: "BRAZILIAN_CPF",
  regex: /\b(\d{3}\.?\d{3}\.?\d{3}-?\d{2})\b/g,
  placeholder: "[BR_CPF_{n}]",
  priority: 90,
  severity: "high",
  description: "Brazilian CPF (Individual Taxpayer ID)",
  validator: (value: string, _context: string) => {
    const cleaned = value.replace(/[.-]/g, "");
    if (!/^\d{11}$/.test(cleaned)) return false;
    const digits = cleaned.split("").map(Number);

    // Check for all same digits (invalid)
    if (new Set(digits).size === 1) return false;

    // First check digit
    let sum = 0;
    for (let i = 0; i < 9; i++) {
      sum += digits[i] * (10 - i);
    }
    let check1 = 11 - (sum % 11);
    if (check1 >= 10) check1 = 0;

    if (check1 !== digits[9]) return false;

    // Second check digit
    sum = 0;
    for (let i = 0; i < 10; i++) {
      sum += digits[i] * (11 - i);
    }
    let check2 = 11 - (sum % 11);
    if (check2 >= 10) check2 = 0;

    return check2 === digits[10];
  },
};

/**
 * Brazilian CNPJ (Company ID)
 * Format: 14 digits with checksum
 */
export const BRAZILIAN_CNPJ: PIIPattern = {
  type: "BRAZILIAN_CNPJ",
  regex: /\b(\d{2}\.?\d{3}\.?\d{3}\/?\d{4}-?\d{2})\b/g,
  placeholder: "[BR_CNPJ_{n}]",
  priority: 85,
  severity: "high",
  description: "Brazilian CNPJ (Company Tax ID)",
  validator: (value: string, _context: string) => {
    const cleaned = value.replace(/[.\-/]/g, "");
    if (!/^\d{14}$/.test(cleaned)) return false;
    const digits = cleaned.split("").map(Number);

    // Check for all same digits (invalid)
    if (new Set(digits).size === 1) return false;

    // First check digit
    const weights1 = [5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    let sum = 0;
    for (let i = 0; i < 12; i++) {
      sum += digits[i] * weights1[i];
    }
    let check1 = sum % 11;
    check1 = check1 < 2 ? 0 : 11 - check1;

    if (check1 !== digits[12]) return false;

    // Second check digit
    const weights2 = [6, 5, 4, 3, 2, 9, 8, 7, 6, 5, 4, 3, 2];
    sum = 0;
    for (let i = 0; i < 13; i++) {
      sum += digits[i] * weights2[i];
    }
    let check2 = sum % 11;
    check2 = check2 < 2 ? 0 : 11 - check2;

    return check2 === digits[13];
  },
};

/**
 * Mexican CURP (Clave Única de Registro de Población)
 * Format: 18 characters (4 letters + 6 digits (YYMMDD) + 1 letter + 6 alphanumeric + 1 digit)
 */
export const MEXICAN_CURP: PIIPattern = {
  type: "MEXICAN_CURP",
  regex: /\b([A-Z]{4}\d{6}[HM][A-Z]{5}[0-9A-Z]\d)\b/gi,
  placeholder: "[MX_CURP_{n}]",
  priority: 90,
  severity: "high",
  description: "Mexican CURP (Population Registry Code)",
  validator: (value: string, _context: string) => {
    const curp = value.toUpperCase();

    // Gender must be H (Hombre/Male) or M (Mujer/Female)
    const gender = curp[10];
    if (gender !== "H" && gender !== "M") return false;

    // State code (positions 11-12) must be valid
    const validStates = [
      "AS",
      "BC",
      "BS",
      "CC",
      "CL",
      "CM",
      "CS",
      "CH",
      "DF",
      "DG",
      "GT",
      "GR",
      "HG",
      "JC",
      "MC",
      "MN",
      "MS",
      "NT",
      "NL",
      "OC",
      "PL",
      "QT",
      "QR",
      "SP",
      "SL",
      "SR",
      "TC",
      "TS",
      "TL",
      "VZ",
      "YN",
      "ZS",
      "NE", // NE = Nacido en el Extranjero (Born abroad)
    ];
    const stateCode = curp.substring(11, 13);
    return validStates.includes(stateCode);
  },
};

/**
 * Mexican RFC (Registro Federal de Contribuyentes)
 * Format: 12-13 characters (4 letters + 6 digits + 2-3 alphanumeric)
 */
export const MEXICAN_RFC: PIIPattern = {
  type: "MEXICAN_RFC",
  regex: /\b([A-Z&Ñ]{3,4}\d{6}[A-Z0-9]{2,3})\b/gi,
  placeholder: "[MX_RFC_{n}]",
  priority: 90,
  severity: "high",
  description: "Mexican RFC (Tax ID)",
  validator: (value: string, context: string) => {
    const rfc = value.toUpperCase();

    // Must be in Mexican/tax context
    const relevantContext = /rfc|mexican|mexico|impuesto|contribuyente/i.test(
      context,
    );
    if (!relevantContext) return false;

    // Length must be 12 (individuals) or 13 (legal entities)
    if (rfc.length !== 12 && rfc.length !== 13) return false;

    // Date part (positions 4-9) should be valid YYMMDD
    // Year (positions 4-5) not validated as 00-99 are all potentially valid
    const month = parseInt(rfc.substring(6, 8));
    const day = parseInt(rfc.substring(8, 10));

    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;

    return true;
  },
};

// Export all international patterns
export const internationalPatterns: PIIPattern[] = [
  // Europe
  GERMAN_TAX_ID,
  FRENCH_SOCIAL_SECURITY,
  SPANISH_DNI,
  ITALIAN_FISCAL_CODE,
  DUTCH_BSN,
  POLISH_PESEL,

  // Asia-Pacific
  INDIAN_AADHAAR,
  AUSTRALIAN_MEDICARE,
  AUSTRALIAN_TFN,
  SINGAPORE_NRIC,
  JAPANESE_MY_NUMBER,
  JAPANESE_CORPORATE_NUMBER,
  SOUTH_KOREAN_RRN,

  // Americas
  CANADIAN_SIN,
  BRAZILIAN_CPF,
  BRAZILIAN_CNPJ,
  MEXICAN_CURP,
  MEXICAN_RFC,

  // Middle East
  ...middleEastPatterns,

  // Africa
  ...africaPatterns,

  // Southeast Asia
  ...southeastAsiaPatterns,

  // Latin America
  ...latinAmericaPatterns,

  // Eastern Europe
  ...easternEuropePatterns,

  // Oceania & Pacific
  ...oceaniaPatterns,

  // Central Asia
  ...centralAsiaPatterns,
];
