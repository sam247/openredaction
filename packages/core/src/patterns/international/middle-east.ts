/**
 * Middle East National ID Patterns
 * Comprehensive coverage for Gulf Cooperation Council (GCC) and regional countries
 */

import type { PIIPattern } from "../../types";
import {
  validateEmiratesID,
  validateIsraelID,
  validateSaudiNationalID,
  validateSaudiVATNumber,
  validateTurkeyID,
  validateUAETRN,
} from "../../validators";

/**
 * UAE Emirates ID
 * Format: 784-YYYY-NNNNNNN-C (15 digits)
 * The final digit is a Luhn check digit. The ICP publishes no check-digit
 * rule; u.ae/ICP/DoH define the 15-digit shape. Example: 784-1990-1234567-6
 */
export const UAE_EMIRATES_ID: PIIPattern = {
  type: "UAE_EMIRATES_ID",
  regex: /\b(784[-\s]?\d{4}[-\s]?\d{7}[-\s]?\d)\b/g,
  placeholder: "[UAE_ID_{n}]",
  priority: 95,
  severity: "high",
  description:
    "UAE Emirates ID (15 digits starting with 784, Luhn check digit)",
  validator: (value: string, context: string) => {
    if (!validateEmiratesID(value)) {
      return false;
    }

    // Context requires a UAE signal. Generic "national ID" is rejected so
    // another country's label cannot claim an Emirates ID (Session 6).
    return /\buae\b|emirates|dubai|abu[- ]?dhabi/i.test(context);
  },
};

/**
 * UAE VAT Tax Registration Number (TRN)
 * Format: 15 digits, starts with 1 and ends with 03 (PINT AE IBR-132-AE).
 * Example: 100000000000003
 * No check-digit algorithm is published; shape and context only. UAE trade
 * licence numbers have no national format and are not matched.
 */
export const UAE_VAT_NUMBER: PIIPattern = {
  type: "UAE_VAT_NUMBER",
  regex: /\b(1\d{12}03)\b/g,
  placeholder: "[AE_VAT_{n}]",
  priority: 90,
  severity: "medium",
  description:
    "UAE VAT Tax Registration Number (15 digits starting with 1 and ending with 03)",
  validator: (value: string, context: string) => {
    if (!validateUAETRN(value)) {
      return false;
    }

    const hasUAESignal = /uae|emirates|dubai|abu[- ]?dhabi|\bfta\b/i.test(
      context,
    );
    const hasTaxLabel = /\btrn\b|\bvat\b|\btax\b|\btin\b/i.test(context);
    return hasUAESignal && hasTaxLabel;
  },
};

/**
 * Saudi Arabia National ID / Iqama
 * Format: 1NNNNNNNNN (citizen) or 2NNNNNNNNN (resident Iqama), 10 digits.
 * NPHIES rules BV-00797/BV-00798 define the shape and leading digit. The final
 * digit is a Luhn check digit (SAP SuccessFactors; Saudi DGA validator).
 * Example: 1234567897
 */
export const SAUDI_NATIONAL_ID: PIIPattern = {
  type: "SAUDI_NATIONAL_ID",
  regex: /\b([12]\d{9})\b/g,
  placeholder: "[SA_ID_{n}]",
  priority: 95,
  severity: "high",
  description:
    "Saudi Arabia National ID or Iqama (10 digits with Luhn check digit)",
  validator: (value: string, context: string) => {
    if (!validateSaudiNationalID(value)) {
      return false;
    }

    // Context requires a Saudi signal. Generic "national ID" and "kingdom"
    // (which matches "United Kingdom") are rejected (Session 6).
    return /\bsaudi\b|\bksa\b|iqama|muqeem/i.test(context);
  },
};

/**
 * Saudi Arabia VAT registration number
 * Format: 15 digits, first and last digit 3 (ZATCA BR-KSA-40/BR-KSA-44).
 * Example: 300000000000003
 * No check-digit algorithm is published; shape and context only.
 */
export const SAUDI_VAT_NUMBER: PIIPattern = {
  type: "SAUDI_VAT_NUMBER",
  regex: /\b(3\d{13}3)\b/g,
  placeholder: "[SA_VAT_{n}]",
  priority: 90,
  severity: "medium",
  description:
    "Saudi Arabia VAT registration number (15 digits, starts and ends with 3)",
  validator: (value: string, context: string) => {
    if (!validateSaudiVATNumber(value)) {
      return false;
    }

    const hasSaudiSignal = /saudi|\bksa\b|zatca/i.test(context);
    const hasTaxLabel = /\bvat\b|\btax\b|\btin\b/i.test(context);
    return hasSaudiSignal && hasTaxLabel;
  },
};

/**
 * Israel Teudat Zehut (ID Number)
 * Format: 9 digits with Luhn-variant checksum (weights 1,2 from the left).
 * The Population and Immigration Authority publishes no formula; the check
 * digit is required on official forms. 000000000 is rejected.
 * Example: 123456782
 */
export const ISRAEL_ID: PIIPattern = {
  type: "ISRAEL_ID",
  regex: /\b(\d{9})\b/g,
  placeholder: "[IL_ID_{n}]",
  priority: 95,
  severity: "high",
  description: "Israel Teudat Zehut ID number (9 digits with Luhn check digit)",
  validator: (value: string, context: string) => {
    if (!validateIsraelID(value)) {
      return false;
    }

    // Context requires an Israel or Teudat Zehut signal; generic
    // "national ID" is rejected (Session 6).
    return /\bisrael(?:i)?\b|teudat|zehut/i.test(context);
  },
};

/**
 * Turkey TC Kimlik No (Turkish ID Number)
 * Format: 11 digits with the official two check digits; first digit is 1-9.
 * Civil Registration Services Law No. 5490; NVİ. Example: 12345678950
 * Context requires Turkey/Turkish, T.C./TC or Kimlik wording. Generic
 * "national ID" is rejected (Session 6 context hardening, closing the
 * Session 3 decision; see RESEARCH_REGISTER.md).
 */
export const TURKEY_ID: PIIPattern = {
  type: "TURKEY_ID",
  regex: /\b([1-9]\d{10})\b/g,
  placeholder: "[TR_ID_{n}]",
  priority: 95,
  severity: "high",
  description: "Turkey TC Kimlik No (11 digits with checksum)",
  validator: (value: string, context: string) => {
    if (!validateTurkeyID(value)) {
      return false;
    }

    // Context requires a Turkish signal: country names (Turkey, Turkish,
    // Türkiye/Turkiye), the TR country code (UNESCAP "TR Identity Number"),
    // whole-word `tc` or `tr`, or `kimlik`. `tc` must be a whole word so words
    // such as "match" and "watch" do not unlock the pattern, and the `T.C.`
    // abbreviation must not match domain prefixes such as `t.com`.
    return /turkey|turkish|t[uü]rkiye|\btr\b|\btc\b|\bt\.c\.(?![\w.])|kimlik/i.test(
      context,
    );
  },
};

/**
 * Qatar ID (QID)
 * Format: 11 digits
 * Official QID card name (Ministry of Interior / Hukoomi).
 * Example: 12345678901
 */
export const QATAR_ID: PIIPattern = {
  type: "QATAR_ID",
  regex: /\b(\d{11})\b/g,
  placeholder: "[QA_ID_{n}]",
  priority: 90,
  severity: "high",
  description: "Qatar ID (QID) - 11 digits",
  validator: (value: string, context: string) => {
    if (value.length !== 11) return false;

    // Context requires a Qatar/Qatari, QID or Doha signal. Generic
    // "national ID" and "resident permit" are rejected (Session 6).
    return /\bqatar(?:i)?\b|\bqid\b|doha/i.test(context);
  },
};

/**
 * Kuwait Civil ID
 * Format: 12 digits (YYMMDDSSSSC)
 * YY: Birth year, MM: Month, DD: Day, SSSS: Serial, C: Check digit
 * Official PACI Civil ID number (OECD Kuwait TIN: 12-digit Civil ID).
 * Example: 290101112345
 */
export const KUWAIT_CIVIL_ID: PIIPattern = {
  type: "KUWAIT_CIVIL_ID",
  regex: /\b(\d{12})\b/g,
  placeholder: "[KW_ID_{n}]",
  priority: 90,
  severity: "high",
  description: "Kuwait Civil ID (12 digits)",
  validator: (value: string, context: string) => {
    if (value.length !== 12) return false;

    // Context requires Kuwait/Kuwaiti, PACI or the published name "Civil ID".
    // Generic "national ID" is rejected (Session 6).
    if (!/\bkuwait(?:i)?\b|\bpaci\b|\bcivil[- ]?id\b/i.test(context)) {
      return false;
    }

    // Basic date validation (YYMMDD)
    const month = parseInt(value.substring(2, 4), 10);
    const day = parseInt(value.substring(4, 6), 10);

    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;

    return true;
  },
};

/**
 * Bahrain CPR (Central Population Register)
 * Format: 9 digits (YYMMDDXXX)
 * YY: Birth year (e.g., 85 for 1985), MM: Month, DD: Day, XXX: Serial
 * Official 9-digit personal number on the Bahrain ID card (bahrain.bh).
 * Example: 850101123
 */
export const BAHRAIN_CPR: PIIPattern = {
  type: "BAHRAIN_CPR",
  regex: /\b(\d{9})\b/g,
  placeholder: "[BH_CPR_{n}]",
  priority: 85,
  severity: "high",
  description: "Bahrain CPR (Central Population Register) - 9 digits",
  validator: (value: string, context: string) => {
    if (value.length !== 9) return false;

    // Context requires Bahrain/Bahraini, CPR or Central Population Register.
    // Generic "national ID" is rejected (Session 6).
    if (!/\bbahrain(?:i)?\b|\bcpr\b|central[- ]?population/i.test(context)) {
      return false;
    }

    // Date validation (YYMMDD)
    const month = parseInt(value.substring(2, 4), 10);
    const day = parseInt(value.substring(4, 6), 10);

    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;

    return true;
  },
};

/**
 * Oman Civil ID
 * Format: 8 digits
 * Official Royal Oman Police "Civil Status Card" and "civil number"
 * (rop.gov.om); context requires Oman/Omani, Muscat or Civil Status/Civil
 * number wording.
 * Example: 12345678
 */
export const OMAN_CIVIL_ID: PIIPattern = {
  type: "OMAN_CIVIL_ID",
  regex: /\b(\d{8})\b/g,
  placeholder: "[OM_ID_{n}]",
  priority: 85,
  severity: "high",
  description: "Oman Civil ID (8 digits)",
  validator: (value: string, context: string) => {
    if (value.length !== 8) return false;

    // Context requires an Oman signal (Oman/Omani/Muscat) or the published
    // "Civil Status"/"Civil number" wording. Generic "national ID", "Civil ID"
    // and substrings such as "Roman" or "woman" are rejected (Session 6).
    return /\boman(?:i)?\b|\bmuscat\b|civil[- ]?status|civil[- ]?number/i.test(
      context,
    );
  },
};

/**
 * Jordan National ID
 * Format: 10 digits
 * Official Civil Status and Passports Department national number.
 * Example: 1234567890
 */
export const JORDAN_NATIONAL_ID: PIIPattern = {
  type: "JORDAN_NATIONAL_ID",
  regex: /\b(\d{10})\b/g,
  placeholder: "[JO_ID_{n}]",
  priority: 85,
  severity: "high",
  description: "Jordan National ID (10 digits)",
  validator: (value: string, context: string) => {
    if (value.length !== 10) return false;

    // Context requires Jordan/Jordanian or Amman; generic "national ID" is
    // rejected (Session 6).
    return /\bjordan(?:ian)?\b|\bamman\b/i.test(context);
  },
};

/**
 * Lebanon National ID
 * Format: 7-8 digits
 * Official national ID card unique identification number (UIN; Law 241/2012,
 * Decree 168/2017).
 * Example: 1234567
 */
export const LEBANON_NATIONAL_ID: PIIPattern = {
  type: "LEBANON_NATIONAL_ID",
  regex: /\b(\d{7,8})\b/g,
  placeholder: "[LB_ID_{n}]",
  priority: 85,
  severity: "high",
  description: "Lebanon National ID (7-8 digits)",
  validator: (value: string, context: string) => {
    const length = value.length;
    if (length !== 7 && length !== 8) return false;

    // Context requires Lebanon/Lebanese or Beirut; generic "national ID" is
    // rejected (Session 6).
    return /\blebanon\b|\blebanese\b|\bbeirut\b/i.test(context);
  },
};

// Export all Middle East patterns
export const middleEastPatterns: PIIPattern[] = [
  UAE_EMIRATES_ID,
  UAE_VAT_NUMBER,
  SAUDI_NATIONAL_ID,
  SAUDI_VAT_NUMBER,
  ISRAEL_ID,
  TURKEY_ID,
  QATAR_ID,
  KUWAIT_CIVIL_ID,
  BAHRAIN_CPR,
  OMAN_CIVIL_ID,
  JORDAN_NATIONAL_ID,
  LEBANON_NATIONAL_ID,
];
