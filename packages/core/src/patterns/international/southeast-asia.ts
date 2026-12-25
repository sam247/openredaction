/**
 * Southeast Asian National ID Patterns
 * Coverage for ASEAN countries
 */

import type { PIIPattern } from "../../types";
import {
  validateIndonesiaNIK,
  validateMalaysiaMyKad,
  validateThailandNationalID,
} from "../../validators";

/**
 * Indonesia NIK (Nomor Induk Kependudukan)
 * Format: 16 digits: 6-digit region code (province, regency/city, district),
 * 6-digit birth date DDMMYY (40 added to the day for women), and a 4-digit
 * serial. Citizens abroad use the NIT form: first two digits 99, then a
 * 3-digit country code and 1-digit representative code. Government Regulation
 * No. 40 of 2019, Articles 31-32. No check digit is published; validation
 * covers shape, province/NIT prefix, calendar date and female day offset only.
 * Value boundaries reject attached longer numbers.
 */
export const INDONESIA_NIK: PIIPattern = {
  type: "INDONESIA_NIK",
  regex:
    /(?=\d)(?<![\w-])(?<!\d[^\S\r\n]*)(\d{16})(?![\w-])(?![^\S\r\n]*(?:-[^\S\r\n]*)?\d)/g,
  placeholder: "[ID_NIK_{n}]",
  priority: 90,
  severity: "high",
  description: "Indonesia NIK (National ID number, 16 digits)",
  validator: (value: string, context: string) => {
    if (!validateIndonesiaNIK(value)) {
      return false;
    }

    // Require an Indonesia/NIK/NIT signal; generic "national ID" is ambiguous.
    return /indonesia|indonesian|\bnik\b|\bnit\b|nomor[- ]?induk|\bktp\b/i.test(
      context,
    );
  },
};

/**
 * Indonesia NPWP (Tax ID)
 * Format: 15 digits (XX.XXX.XXX.X-XXX.XXX)
 * Example: 12.345.678.9-012.345
 */
export const INDONESIA_NPWP: PIIPattern = {
  type: "INDONESIA_NPWP",
  regex: /\b(\d{2}\.?\d{3}\.?\d{3}\.?\d[-.]?\d{3}\.?\d{3})\b/g,
  placeholder: "[ID_NPWP_{n}]",
  priority: 90,
  severity: "high",
  description: "Indonesia NPWP (Tax ID number)",
  validator: (value: string, context: string) => {
    const cleaned = value.replace(/[.-]/g, "");
    if (cleaned.length !== 15) return false;

    // Context validation required
    return /indonesia|npwp|tax|pajak|wajib[- ]?pajak/i.test(context);
  },
};

/**
 * Thailand National ID (เลขประจำตัวประชาชน)
 * 13 digits: person category, registration office, sequence, and a MOD 11
 * check digit. Department of Provincial Administration data standard and the
 * OECD TIN guide for Thailand confirm the layout and check digit; the
 * published formula weights the first 12 digits by 13..2 and uses
 * (11 - (sum mod 11)) mod 10. The first digit is 1-8 for citizen categories,
 * but a 2018 BORA regulation also assigns 00-prefixed 13-digit numbers to
 * certain registered foreign workers, so the first digit is not restricted.
 * Accepts compact, 1-4-5-2-1 hyphen and single-space grouping; shape and
 * checksum only, not proof of issuance.
 */
export const THAILAND_NATIONAL_ID: PIIPattern = {
  type: "THAILAND_NATIONAL_ID",
  regex:
    /(?=\d)(?<![\w-])(?<!\d[^\S\r\n]*)(\d{13}|\d-\d{4}-\d{5}-\d{2}-\d|\d[^\S\r\n]\d{4}[^\S\r\n]\d{5}[^\S\r\n]\d{2}[^\S\r\n]\d)(?![\w-])(?![^\S\r\n]*(?:-[^\S\r\n]*)?\d)/g,
  placeholder: "[TH_ID_{n}]",
  priority: 90,
  severity: "high",
  description: "Thailand National ID (13 digits with MOD 11 check digit)",
  validator: (value: string, context: string) => {
    if (!validateThailandNationalID(value)) {
      return false;
    }

    // Require a Thai label or number name; generic "national ID" is ambiguous.
    return /\bthai(?:land)?\b|บัตร(?:ประจำตัว)?ประชาชน|เลขประจำตัวประชาชน/i.test(
      context,
    );
  },
};

/**
 * Malaysia MyKad / National Registration Identity Card number
 * 12 digits: YYMMDD birth date, two-digit place-of-birth code, three-digit
 * serial and one-digit gender code. National Registration Regulations 1990
 * define the 12-digit number; JPN publishes state codes (01-16, 21-59, 82)
 * and country codes (60-68, 71, 72, 74-79, 83-93, 98, 99). No check digit is
 * published, so validation covers shape, calendar date, place-of-birth code
 * and context only; the serial and final digit are not checked.
 */
export const MALAYSIA_MYKAD: PIIPattern = {
  type: "MALAYSIA_MYKAD",
  regex:
    /(?=\d)(?<![\w-])(?<!\d[^\S\r\n]*)(\d{6}-\d{2}-\d{4}|\d{12})(?![\w-])(?![^\S\r\n]*(?:-[^\S\r\n]*)?\d)/g,
  placeholder: "[MY_IC_{n}]",
  priority: 90,
  severity: "high",
  description: "Malaysia MyKad/IC number (12 digits)",
  validator: (value: string, context: string) => {
    if (!validateMalaysiaMyKad(value)) {
      return false;
    }

    // Require a Malaysian label; generic "IC number" or "national ID" is
    // ambiguous and NRIC alone is also used in Singapore.
    return /malaysia|malaysian|mykad|kad[-\s]?pengenalan/i.test(context);
  },
};

/**
 * Philippines UMID (Unified Multi-Purpose ID)
 * Format: 12 digits (XXXX-XXXXXXX-X)
 * Example: 1234-5678901-2
 */
export const PHILIPPINES_UMID: PIIPattern = {
  type: "PHILIPPINES_UMID",
  regex: /\b(\d{4}[-\s]?\d{7}[-\s]?\d)\b/g,
  placeholder: "[PH_UMID_{n}]",
  priority: 85,
  severity: "high",
  description: "Philippines UMID number (12 digits)",
  validator: (value: string, context: string) => {
    const cleaned = value.replace(/[-\s]/g, "");
    if (cleaned.length !== 12) return false;

    // Context validation required
    return /philippines|filipino|umid|unified|multipurpose|national[- ]?id/i.test(
      context,
    );
  },
};

/**
 * Vietnam CCCD (Citizen Identity Card)
 * Format: 12 digits
 * Example: 001234567890
 */
export const VIETNAM_CCCD: PIIPattern = {
  type: "VIETNAM_CCCD",
  regex: /\b(\d{12})\b/g,
  placeholder: "[VN_CCCD_{n}]",
  priority: 85,
  severity: "high",
  description: "Vietnam CCCD (Citizen Identity Card, 12 digits)",
  validator: (value: string, context: string) => {
    if (value.length !== 12) return false;

    // Context validation required
    return /vietnam|vietnamese|cccd|citizen[- ]?identity|cmnd|national[- ]?id/i.test(
      context,
    );
  },
};

/**
 * Myanmar NRC (National Registration Card)
 * Format: X/XXX(N)XXXXXX
 * Example: 12/OuKaMa(N)123456
 */
export const MYANMAR_NRC: PIIPattern = {
  type: "MYANMAR_NRC",
  regex: /\b(\d{1,2}\/[A-Z][a-z]+\([NC]\)\d{6})\b/g,
  placeholder: "[MM_NRC_{n}]",
  priority: 85,
  severity: "high",
  description: "Myanmar NRC (National Registration Card)",
  validator: (value: string, context: string) => {
    // Must contain (N) or (C) indicator
    if (!/\([NC]\)/.test(value)) return false;

    // Context validation required
    return /myanmar|burmese|nrc|national[- ]?registration|identity/i.test(
      context,
    );
  },
};

// Export all Southeast Asia patterns
export const southeastAsiaPatterns: PIIPattern[] = [
  INDONESIA_NIK,
  INDONESIA_NPWP,
  THAILAND_NATIONAL_ID,
  MALAYSIA_MYKAD,
  PHILIPPINES_UMID,
  VIETNAM_CCCD,
  MYANMAR_NRC,
];
