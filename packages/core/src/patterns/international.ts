/**
 * International PII Patterns
 * Government IDs and identification numbers for countries worldwide
 */

import type { PIIPattern } from "../types";
import {
  validateAadhaar,
  validateDutchBSN,
  validateFrenchSocialSecurity,
  validateGermanTaxId,
  validateIndianABHA,
  validateIndianDrivingLicense,
  validateIndianEPIC,
  validateIndianPassport,
  validateIndianUAN,
  validatePAN,
  validatePolishPESEL,
  validateSpanishDNI,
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
 * German Tax ID (Steueridentifikationsnummer / IdNr)
 * Format: 11 digits; the eleventh digit is an ELSTER check digit.
 * Accepted forms: contiguous 11 digits, or the official 2-3-3-3 digit groups
 * separated by inline spaces (as printed on the BZSt notification letter).
 * Hyphens and dots are not official separators and are not matched.
 * The validator enforces no leading zero, the repeated-digit rule, the
 * no-three-consecutive-equal-digits rule, the ELSTER check digit and
 * German/tax context. "Steuernummer" alone is not accepted as context.
 */
export const GERMAN_TAX_ID: PIIPattern = {
  type: "GERMAN_TAX_ID",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029])*)\b(\d{11}|\d{2}[^\S\r\n\u2028\u2029]+\d{3}[^\S\r\n\u2028\u2029]+\d{3}[^\S\r\n\u2028\u2029]+\d{3})\b(?!(?:[^\S\r\n\u2028\u2029])*\d)/g,
  placeholder: "[DE_TAX_ID_{n}]",
  priority: 85,
  severity: "high",
  description:
    "German Tax Identification Number (Steueridentifikationsnummer / IdNr)",
  validator: (value: string, context: string) => {
    if (!validateGermanTaxId(value)) {
      return false;
    }

    // Require German or tax context. Word boundaries keep "Steuernummer" from
    // unlocking the pattern on its own.
    return /\b(?:steuer(?:[\s-]?id(?:entifikationsnummer)?)?|identifikationsnummer|id(?:-?nr)|lohnsteuer|elster|bzst|finanzamt|german|deutschland|tax(?:payer)?)\b/i.test(
      context,
    );
  },
};

/**
 * French Social Security Number (Numéro de Sécurité Sociale / NIR)
 * Format: full 15-character NIR with key: 13-character NIR plus a 2-digit
 * mod-97 key. The 13-character body is sex (1) + year (2) + month (2) +
 * place of birth (5: dept/commune, DOM dept/commune, or 99 + country) +
 * order (3). Department 2A/2B (Corsica) is adjusted as defined by INSEE.
 *
 * Accepted forms: contiguous 15 characters, or grouped forms with inline
 * spaces or hyphens between the official groups (including the INSEE example
 * shape `1 21 12 77 131 232 - 50`). Line breaks end a number. The validator
 * enforces the INSEE XML shape and key only; leading digits, month codes and
 * department letters are left as documented open questions.
 */
export const FRENCH_SOCIAL_SECURITY: PIIPattern = {
  type: "FRENCH_SOCIAL_SECURITY",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029]|-)*)\b(\d(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{2}(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{2}(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d[0-9AB](?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{3}(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{3}(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{2})\b(?!(?:[^\S\r\n\u2028\u2029]|-)*\d)/gi,
  placeholder: "[FR_SSN_{n}]",
  priority: 90,
  severity: "high",
  description: "French Social Security Number (NIR)",
  validator: (value: string, context: string) => {
    if (!validateFrenchSocialSecurity(value)) {
      return false;
    }

    // The key rejects about 96% of arbitrary 15-digit strings; require a
    // French or social-security context to keep false positives low.
    return /\bnir\b|s[eé]curit[eé][\s-]?sociale|social[\s-]?security|num[eé]ro\s+d[eu]\s+s[eé]curit[eé]|insee|\bcpam\b|\bameli\b|assurance[\s-]?maladie|caisse\s+primaire|french|france|fran[cç]ais/i.test(
      context,
    );
  },
};

/**
 * Spanish DNI/NIE (Documento Nacional de Identidad / Número de Identidad de
 * Extranjero), which is the personal NIF for Spanish nationals and foreign
 * residents. Format: 8 digits + 1 control letter, or X/Y/Z + 7 digits + 1
 * control letter. Leading zeros are allowed in DNI numbers. Official formats
 * are contiguous; spaces, hyphens and dots are not accepted. The mod-23
 * control letter and the NIE X/Y/Z mapping are enforced by
 * validateSpanishDNI. Detection requires DNI, NIE, NIF, Spanish or tax/interior
 * context because the check letter alone rejects only 22 of 23 letters.
 */
export const SPANISH_DNI: PIIPattern = {
  type: "SPANISH_DNI",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029]|-)*)\b([0-9]{8}[A-Z]|[XYZ][0-9]{7}[A-Z])\b(?!(?:[^\S\r\n\u2028\u2029]|-)*\d)/gi,
  placeholder: "[ES_DNI_{n}]",
  priority: 90,
  severity: "high",
  description: "Spanish National ID or Foreigner ID (DNI/NIE, personal NIF)",
  validator: (value: string, context: string) => {
    if (!validateSpanishDNI(value)) {
      return false;
    }

    return /\b(?:dni|nie|nif)\b|documento\s+nacional\s+de\s+identidad|n[uú]mero\s+de\s+identidad\s+de\s+extranjero|n[uú]mero\s+de\s+identificaci[oó]n\s+fiscal|identificaci[oó]n\s+fiscal|\bspanish\b|\bspain\b|espa[nñ]a|espa[nñ]ol(?:a)?|\bministerio\s+del\s+interior\b|\bagencia\s+tributaria\b/i.test(
      context,
    );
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
 * Format: 9 contiguous digits with the official 11-proof (weights 9..2 on the
 * first eight digits and -1 on the last digit; the total is divisible by 11).
 * Leading zeros are valid: official Dutch guidance says a BSN can begin with
 * one or more zeros and that an 8-digit BSN is padded with a leading zero.
 * The first three digits must contain a non-zero digit (Belastingdienst), so
 * 000... values are rejected. Detection requires BSN, Dutch or Netherlands
 * context.
 */
export const DUTCH_BSN: PIIPattern = {
  type: "DUTCH_BSN",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029]|-)*)\b(\d{9})\b(?!(?:[^\S\r\n\u2028\u2029]|-)*\d)/g,
  placeholder: "[NL_BSN_{n}]",
  priority: 90,
  severity: "high",
  description: "Dutch Citizen Service Number (BSN)",
  validator: (value: string, context: string) => {
    if (!validateDutchBSN(value)) {
      return false;
    }

    return /\bbsn\b|burgerservicenummer|burger\s*service\s*nummer|\bsofi(?:nummer)?\b|\bdutch\b|\bnetherlands\b|\bnederland(?:s)?\b|\bbelastingdienst\b|\brvig\b|\bsvb\b|\bcitizen\s+service\s+number\b/i.test(
      context,
    );
  },
};

/**
 * Polish PESEL
 * Format: 11 contiguous digits: birth date (YY, encoded month with century
 * offset, DD), four-digit serial with sex on the last digit, and one check
 * digit under weights 1,3,7,9,1,3,7,9,1,3. The month offsets decode 1800-1899
 * (+80), 1900-1999 (0), 2000-2099 (+20), 2100-2199 (+40) and 2200-2299 (+60),
 * and the encoded date must be a valid Gregorian date. Detection requires
 * PESEL, Polish or Poland context.
 */
export const POLISH_PESEL: PIIPattern = {
  type: "POLISH_PESEL",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029]|-)*)\b(\d{11})\b(?!(?:[^\S\r\n\u2028\u2029]|-)*\d)/g,
  placeholder: "[PL_PESEL_{n}]",
  priority: 90,
  severity: "high",
  description: "Polish National Identification Number (PESEL)",
  validator: (value: string, context: string) => {
    if (!validatePolishPESEL(value)) {
      return false;
    }

    return /\bpesel\b|\bpolish\b|\bpoland\b|\bpolska\b|(?:powszechny\s+elektroniczny\s+system\s+)?ewidencji\s+ludno[sś]ci/i.test(
      context,
    );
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
 * Indian Permanent Account Number (PAN)
 * Format: AAAAA9999A. Characters 1-3 are the alphabetic series (AAA-ZZZ),
 * character 4 is the holder status (A, B, C, F, G, H, J, L, P, T), character 5
 * is the first letter of the surname or name, characters 6-9 are a serial from
 * 0001 to 9999, and character 10 is an alphabetic check character.
 *
 * The check-character algorithm is not published, so the tenth character is
 * validated as a letter only. Detection is case-insensitive to catch lowercase
 * text; official cards and bulk formats use uppercase.
 */
export const INDIAN_PAN: PIIPattern = {
  type: "INDIAN_PAN",
  regex: /\b([A-Z]{3}[ABCFGHJLPT][A-Z](?!0000)\d{4}[A-Z])\b/gi,
  placeholder: "[IN_PAN_{n}]",
  priority: 90,
  severity: "high",
  description: "Indian Permanent Account Number (PAN)",
  validator: (value: string, context: string) => {
    if (!validatePAN(value)) {
      return false;
    }

    // Require PAN, tax or India context. Use word boundaries so words such as
    // "panel" or "pandemic" do not unlock the pattern.
    const relevantContext =
      /\bpan\b|permanent account number|income[\s-]?tax|\btax\b|taxpayer|assessee|\bindia(?:n)?\b/i.test(
        context,
      );
    return relevantContext;
  },
};

/**
 * Indian Elector Photo Identity Card (EPIC / Voter ID) number
 * Format: 3 letters (Functional Unique Serial Number code) + 6-digit serial
 * + 1 check digit. The Election Commission of India does not publish the
 * check-digit algorithm or FUSN letter ranges, so validation is structural.
 */
export const INDIAN_EPIC: PIIPattern = {
  type: "INDIAN_EPIC",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029]|-)*)\b([A-Z]{3}\d{7})\b(?!(?:[^\S\r\n\u2028\u2029]|-)*\d)/gi,
  placeholder: "[IN_EPIC_{n}]",
  priority: 90,
  severity: "high",
  description: "Indian Voter ID / Elector Photo Identity Card (EPIC) number",
  validator: (value: string, context: string) => {
    if (!validateIndianEPIC(value)) {
      return false;
    }

    // "EPIC" is also an ordinary English word or an unrelated acronym.
    // Require a label or value marker ("EPIC No.", "EPIC number/card/ID",
    // "EPIC:" or "EPIC=") or other voter/India context.
    return /\bepic\s*(?:(?:card|number|no\.?|id)\b|[:=])|photo\s+identity\s+card|\bvoter\b|\belector(?:al)?\b|election\s+commission|\bindia(?:n)?\b|मतदाता/i.test(
      context,
    );
  },
};

/**
 * Indian Driving Licence number
 * Formats:
 * - current national 16-character format: state code (2 letters) + authority
 *   code (2 chars) + issue type N/R/D + year (4 digits) + serial (6 digits) +
 *   check digit (1 digit); printed on VIZ as SCACN-yyyy-123456C;
 * - legacy Sarathi entry format: SS RR YYYY NNNNNNN (15 characters, or 16
 *   characters with a hyphen after the state code or a space after the RTO
 *   code, as accepted by Parivahan).
 * The checksum algorithm is not published, so the final digit is validated as
 * a digit only. Detection requires driving-licence or India context; bare
 * "DL-..." does not unlock the pattern on its own.
 */
export const INDIAN_DRIVING_LICENSE: PIIPattern = {
  type: "INDIAN_DRIVING_LICENSE",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029]|-)*)\b([A-Z]{2}[A-Z0-9]{2}[NRD](?:-\d{4}-\d{7}|\d{11})|[A-Z]{2}-\d{2}\d{11}|[A-Z]{2}\d{2}[^\S\r\n\u2028\u2029]\d{11}|[A-Z]{2}\d{13})\b(?!(?:[^\S\r\n\u2028\u2029]|-)*\d)/gi,
  placeholder: "[IN_DL_{n}]",
  priority: 90,
  severity: "high",
  description: "Indian Driving Licence Number",
  validator: (value: string, context: string) => {
    if (!validateIndianDrivingLicense(value)) {
      return false;
    }

    return /driving[\s-]?licen[cs]e|driver'?s?\s+licen[cs]e|driving[\s-]?permit|motor\s+driving|\bparivahan\b|\bsarathi\b|\brto\b|\bd\.?l\.?\s*(?:no\.?|number|#|[:=])|\bindia(?:n)?\b/i.test(
      context,
    );
  },
};

/**
 * Indian Passport Number
 * Format: 1 letter + 7 digits (documented on Indian government receiving
 * forms). No public checksum. Detection requires passport context; the name
 * of the country alone is not enough. A reported two-letter, six-digit
 * e-passport format is not confirmed by an official MEA specification and is
 * not covered.
 */
export const INDIAN_PASSPORT: PIIPattern = {
  type: "INDIAN_PASSPORT",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029]|-)*)\b([A-Z]\d{7})\b(?!(?:[^\S\r\n\u2028\u2029]|-)*\d)/gi,
  placeholder: "[IN_PASSPORT_{n}]",
  priority: 90,
  severity: "high",
  description: "Indian Passport Number",
  validator: (value: string, context: string) => {
    if (!validateIndianPassport(value)) {
      return false;
    }

    return /\bpassport\b|travel\s+document|पासपोर्ट/i.test(context);
  },
};

/**
 * Indian ABHA (Ayushman Bharat Health Account) Number
 * Format: 14-digit random number. Official documents show it contiguous, in
 * the ABDM deck's 4-4-4-2 grouping (`0000-1111-2222-33`) and in the ABHA V3
 * integrator guide's 2-4-4-4 grouping (`91-1601-4548-XXXX`). A single hyphen or
 * inline space is accepted between those groups; line breaks (including
 * U+2028/U+2029) end a number. There is no published checksum, so validation
 * checks the 14-digit shape only. Detection requires ABHA, Ayushman Bharat,
 * ABDM or health-account context.
 */
export const INDIAN_ABHA: PIIPattern = {
  type: "INDIAN_ABHA",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029]|-)*)\b(\d{14}|\d{2}(?:[^\S\r\n\u2028\u2029]|-)\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{4}|\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{2})\b(?!(?:[^\S\r\n\u2028\u2029]|-)*\d)/g,
  placeholder: "[IN_ABHA_{n}]",
  priority: 90,
  severity: "high",
  description: "Indian ABHA (Ayushman Bharat Health Account) Number",
  validator: (value: string, context: string) => {
    if (!validateIndianABHA(value)) {
      return false;
    }

    return /\babha\b|ayushman\s+bharat|\babdm\b|\bnha\b|health[\s-]?account|health[\s-]?id|digital\s+health/i.test(
      context,
    );
  },
};

/**
 * Indian Universal Account Number (UAN, EPFO)
 * Format: 12 digits. EPFO documents the UAN as a 12-digit number with no
 * published internal structure in its current FAQ. An older KYC manual states
 * a Verhoeff check, but no current official specification was located, so the
 * checksum is not enforced. Detection requires UAN/EPFO/provident-fund
 * context.
 */
export const INDIAN_UAN: PIIPattern = {
  type: "INDIAN_UAN",
  regex:
    /(?<!\d(?:[^\S\r\n\u2028\u2029]|-)*)\b(\d{12})\b(?!(?:[^\S\r\n\u2028\u2029]|-)*\d)/g,
  placeholder: "[IN_UAN_{n}]",
  priority: 85,
  severity: "high",
  description: "Indian Universal Account Number (UAN, EPFO)",
  validator: (value: string, context: string) => {
    if (!validateIndianUAN(value)) {
      return false;
    }

    return /\buan\b|universal\s+account|\bepfo\b|\bepf\b|provident\s+fund|\bpf\b/i.test(
      context,
    );
  },
};

/**
 * Australian Medicare Number
 * Format: 10 digits (9 digits + 1 check digit)
 */
export const AUSTRALIAN_MEDICARE: PIIPattern = {
  type: "AUSTRALIAN_MEDICARE",
  regex: /\b([2-6]\d{3}\s?\d{5}\s?\d)\b/g,
  placeholder: "[AU_MEDICARE_{n}]",
  priority: 90,
  severity: "high",
  description: "Australian Medicare Number",
  validator: (value: string, _context: string) => {
    const cleaned = value.replace(/\s/g, "");

    // Must start with 2-6
    if (!/^[2-6]/.test(cleaned)) return false;

    // Checksum validation
    const weights = [1, 3, 7, 9, 1, 3, 7, 9];
    const digits = cleaned.split("").map(Number);

    let sum = 0;
    for (let i = 0; i < 8; i++) {
      sum += digits[i] * weights[i];
    }

    const checkDigit = sum % 10;
    return checkDigit === digits[8];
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
 * Japanese My Number
 * Format: 12 digits with checksum
 */
export const JAPANESE_MY_NUMBER: PIIPattern = {
  type: "JAPANESE_MY_NUMBER",
  regex: /\b(\d{4}\s?\d{4}\s?\d{4})\b/g,
  placeholder: "[JP_MY_NUMBER_{n}]",
  priority: 95,
  severity: "high",
  description: "Japanese My Number",
  validator: (value: string, context: string) => {
    const cleaned = value.replace(/\s/g, "");

    // Must be in Japanese context
    const relevantContext = /my.number|japan|japanese|マイナンバー/i.test(
      context,
    );
    if (!relevantContext) return false;

    // Checksum validation (Luhn-like)
    const digits = cleaned.split("").map(Number);
    const weights = [1, 2, 1, 2, 1, 2, 1, 2, 1, 2, 1];

    let sum = 0;
    for (let i = 0; i < 11; i++) {
      const product = digits[i] * weights[i];
      sum += Math.floor(product / 10) + (product % 10);
    }

    const checkDigit = (10 - (sum % 10)) % 10;
    return checkDigit === digits[11];
  },
};

/**
 * South Korean RRN (Resident Registration Number)
 * Format: 6 digits (YYMMDD) + 7 digits (region + gender + serial + checksum)
 */
export const SOUTH_KOREAN_RRN: PIIPattern = {
  type: "SOUTH_KOREAN_RRN",
  regex: /\b(\d{6}[-\s]?[1-4]\d{6})\b/g,
  placeholder: "[KR_RRN_{n}]",
  priority: 95,
  severity: "high",
  description: "South Korean Resident Registration Number",
  validator: (value: string, context: string) => {
    const cleaned = value.replace(/[-\s]/g, "");

    // Must be in Korean context
    const relevantContext = /rrn|korean|korea|주민등록번호/i.test(context);
    if (!relevantContext) return false;

    // Gender digit must be 1-4
    const genderDigit = parseInt(cleaned[6]);
    if (genderDigit < 1 || genderDigit > 4) return false;

    // Checksum validation
    const weights = [2, 3, 4, 5, 6, 7, 8, 9, 2, 3, 4, 5];
    const digits = cleaned.split("").map(Number);

    let sum = 0;
    for (let i = 0; i < 12; i++) {
      sum += digits[i] * weights[i];
    }

    const checkDigit = (11 - (sum % 11)) % 10;
    return checkDigit === digits[12];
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
  INDIAN_PAN,
  INDIAN_EPIC,
  INDIAN_DRIVING_LICENSE,
  INDIAN_PASSPORT,
  INDIAN_ABHA,
  INDIAN_UAN,
  AUSTRALIAN_MEDICARE,
  AUSTRALIAN_TFN,
  SINGAPORE_NRIC,
  JAPANESE_MY_NUMBER,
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
