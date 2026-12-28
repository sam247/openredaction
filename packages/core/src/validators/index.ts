/**
 * Validators for PII pattern matching
 */

/**
 * Luhn algorithm validator for credit cards
 * https://en.wikipedia.org/wiki/Luhn_algorithm
 */
export function validateLuhn(cardNumber: string, _context?: string): boolean {
  // Remove any spaces or hyphens
  const cleaned = cardNumber.replace(/[\s-]/g, "");

  // Must be numeric and at least 13 digits
  if (!/^\d{13,19}$/.test(cleaned)) {
    return false;
  }

  let sum = 0;
  let isEven = false;

  // Loop through values starting from the right
  for (let i = cleaned.length - 1; i >= 0; i--) {
    let digit = parseInt(cleaned[i], 10);

    if (isEven) {
      digit *= 2;
      if (digit > 9) {
        digit -= 9;
      }
    }

    sum += digit;
    isEven = !isEven;
  }

  return sum % 10 === 0;
}

/**
 * Total IBAN length per country code for official IBAN registry countries.
 * Must match the `ibantools` dev dependency; enforced by validators.test.ts.
 */
export const IBAN_LENGTHS: Readonly<Record<string, number>> = {
  AD: 24,
  AE: 23,
  AL: 28,
  AT: 20,
  AX: 18,
  AZ: 28,
  BA: 20,
  BE: 16,
  BG: 22,
  BH: 22,
  BR: 29,
  BY: 28,
  CH: 21,
  CR: 22,
  CY: 28,
  CZ: 24,
  DE: 22,
  DK: 18,
  DO: 28,
  EE: 20,
  EG: 29,
  ES: 24,
  FI: 18,
  FO: 18,
  FR: 27,
  GB: 22,
  GE: 22,
  GF: 27,
  GI: 23,
  GL: 18,
  GP: 27,
  GR: 27,
  GT: 28,
  HR: 21,
  HU: 28,
  IE: 22,
  IL: 23,
  IQ: 23,
  IS: 26,
  IT: 27,
  JO: 30,
  KW: 30,
  KZ: 20,
  LB: 28,
  LC: 32,
  LI: 21,
  LT: 20,
  LU: 20,
  LV: 21,
  LY: 25,
  MC: 27,
  MD: 24,
  ME: 22,
  MF: 27,
  MK: 19,
  MN: 20,
  MQ: 27,
  MR: 27,
  MT: 31,
  MU: 30,
  NC: 27,
  NI: 28,
  NL: 18,
  NO: 15,
  OM: 23,
  PF: 27,
  PK: 24,
  PL: 28,
  PM: 27,
  PS: 29,
  PT: 25,
  QA: 29,
  RE: 27,
  RO: 24,
  RS: 22,
  RU: 33,
  SA: 24,
  SC: 31,
  SD: 18,
  SE: 24,
  SI: 19,
  SK: 24,
  SM: 27,
  SO: 23,
  ST: 25,
  SV: 28,
  TF: 27,
  TL: 23,
  TN: 24,
  TR: 26,
  UA: 29,
  VA: 22,
  VG: 24,
  WF: 27,
  XK: 20,
  YE: 30,
  YT: 27,
};

/**
 * IBAN validator with checksum verification
 */
export function validateIBAN(iban: string, _context?: string): boolean {
  // Remove spaces, hyphens, dots and convert to uppercase
  const cleaned = iban.replace(/[\s\u00A0.-]/g, "").toUpperCase();

  // Check format: 2 letters, 2 digits, up to 30 alphanumeric
  if (!/^[A-Z]{2}[0-9]{2}[A-Z0-9]{1,30}$/.test(cleaned)) {
    return false;
  }

  const countryCode = cleaned.substring(0, 2);
  const expectedLength = IBAN_LENGTHS[countryCode];

  if (!expectedLength || cleaned.length !== expectedLength) {
    return false;
  }

  // Move first 4 characters to end
  const rearranged = cleaned.substring(4) + cleaned.substring(0, 4);

  // Replace letters with numbers (A=10, B=11, ..., Z=35)
  const numericString = rearranged.replace(/[A-Z]/g, (char) =>
    (char.charCodeAt(0) - 55).toString(),
  );

  // Perform mod-97 operation
  return mod97(numericString) === 1;
}

/**
 * Helper function for mod-97 calculation on large numbers
 */
function mod97(string: string): number {
  let remainder = 0;
  for (let i = 0; i < string.length; i++) {
    remainder = (remainder * 10 + parseInt(string[i], 10)) % 97;
  }
  return remainder;
}

/**
 * UK National Insurance Number validator
 */
export function validateNINO(nino: string, _context?: string): boolean {
  const cleaned = nino.replace(/[\s\u00A0.-]/g, "").toUpperCase();

  // Format: 2 letters, 6 digits, 1 letter (A, B, C, or D)
  if (!/^[A-CEGHJ-PR-TW-Z]{2}[0-9]{6}[A-D]$/.test(cleaned)) {
    return false;
  }

  // Invalid prefixes
  const invalidPrefixes = ["BG", "GB", "NK", "KN", "TN", "NT", "ZZ"];
  const prefix = cleaned.substring(0, 2);

  return !invalidPrefixes.includes(prefix);
}

/**
 * UK NHS Number validator with checksum
 */
export function validateNHS(nhs: string, _context?: string): boolean {
  const cleaned = nhs.replace(/[\s\u00A0.-]/g, "");

  if (!/^\d{10}$/.test(cleaned)) {
    return false;
  }

  // Calculate check digit using mod 11 algorithm
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(cleaned[i], 10) * (10 - i);
  }

  const checkDigit = 11 - (sum % 11);
  const expectedCheckDigit = checkDigit === 11 ? 0 : checkDigit;

  return expectedCheckDigit === parseInt(cleaned[9], 10) && checkDigit !== 10;
}

/**
 * UK Passport validator
 */
export function validateUKPassport(
  passport: string,
  _context?: string,
): boolean {
  const cleaned = passport.replace(/[\s\u00A0.-]/g, "").toUpperCase();

  // Format: 9 digits or 3 digits + 6 digits
  return /^\d{9}$/.test(cleaned) || /^\d{3}\d{6}$/.test(cleaned);
}

/**
 * US Social Security Number validator (format check only)
 */
export function validateSSN(ssn: string, _context?: string): boolean {
  const cleaned = ssn.replace(/[\s\u00A0.-]/g, "");

  if (!/^\d{9}$/.test(cleaned)) {
    return false;
  }

  // Invalid patterns
  const area = cleaned.substring(0, 3);
  const group = cleaned.substring(3, 5);
  const serial = cleaned.substring(5, 9);

  // Area cannot be 000, 666, or 900-999
  if (area === "000" || area === "666" || parseInt(area, 10) >= 900) {
    return false;
  }

  // Group and serial cannot be all zeros
  if (group === "00" || serial === "0000") {
    return false;
  }

  // Check for known invalid/test SSNs (repeated digits)
  const invalidSSNs = [
    "111111111",
    "222222222",
    "333333333",
    "444444444",
    "555555555",
    "666666666",
    "777777777",
    "888888888",
    "999999999",
  ];

  return !invalidSSNs.includes(cleaned);
}

/**
 * UK Sort Code validator (format check)
 */
export function validateSortCode(sortCode: string, _context?: string): boolean {
  const cleaned = sortCode.replace(/[\s-]/g, "");
  return /^\d{6}$/.test(cleaned);
}

/**
 * US ABA routing number validator
 * https://en.wikipedia.org/wiki/ABA_routing_transit_number
 */
export function validateRoutingNumber(
  routingNumber: string,
  _context?: string,
): boolean {
  const cleaned = routingNumber.replace(/[\s\u00A0.-]/g, "");
  if (!/^\d{9}$/.test(cleaned)) {
    return false;
  }

  const digits = cleaned.split("").map(Number);
  const checksum =
    (3 * (digits[0] + digits[3] + digits[6]) +
      7 * (digits[1] + digits[4] + digits[7]) +
      (digits[2] + digits[5] + digits[8])) %
    10;

  return checksum === 0;
}

/**
 * Luhn check for arbitrary digit string (e.g. Canadian SIN)
 */
function validateLuhnDigits(digits: string): boolean {
  let sum = 0;
  let isEven = false;
  for (let i = digits.length - 1; i >= 0; i--) {
    let d = parseInt(digits[i], 10);
    if (Number.isNaN(d)) return false;
    if (isEven) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    isEven = !isEven;
  }
  return sum % 10 === 0;
}

/**
 * SWIFT/BIC format validation (ISO 9362: 8 or 11 characters)
 */
export function validateSWIFTBIC(bic: string, _context?: string): boolean {
  const cleaned = bic.replace(/\s/g, "").toUpperCase();
  return /^[A-Z]{4}[A-Z]{2}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(cleaned);
}

/**
 * Canadian Social Insurance Number — Luhn checksum on 9 digits
 */
export function validateCanadianSIN(sin: string, _context?: string): boolean {
  const cleaned = sin.replace(/[\s-]/g, "");
  if (!/^\d{9}$/.test(cleaned)) {
    return false;
  }
  if (cleaned === "000000000") {
    return false;
  }
  return validateLuhnDigits(cleaned);
}

/**
 * Australian Tax File Number — weighted checksum (8 or 9 digits)
 */
export function validateAustralianTFN(tfn: string, _context?: string): boolean {
  const cleaned = tfn.replace(/\s/g, "");
  if (!/^\d{8}$/.test(cleaned) && !/^\d{9}$/.test(cleaned)) {
    return false;
  }
  const weights8 = [1, 4, 3, 7, 5, 8, 6, 9];
  const weights9 = [1, 4, 3, 7, 5, 8, 6, 9, 10];
  const weights = cleaned.length === 8 ? weights8 : weights9;
  let sum = 0;
  for (let i = 0; i < cleaned.length; i++) {
    sum += parseInt(cleaned[i], 10) * weights[i];
  }
  return sum % 11 === 0;
}

/**
 * Verhoeff checksum tables (dihedral group D5).
 * The checksum detects every single-digit error and every adjacent transposition.
 */
const VERHOEFF_D: readonly (readonly number[])[] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 2, 3, 4, 0, 6, 7, 8, 9, 5],
  [2, 3, 4, 0, 1, 7, 8, 9, 5, 6],
  [3, 4, 0, 1, 2, 8, 9, 5, 6, 7],
  [4, 0, 1, 2, 3, 9, 5, 6, 7, 8],
  [5, 9, 8, 7, 6, 0, 4, 3, 2, 1],
  [6, 5, 9, 8, 7, 1, 0, 4, 3, 2],
  [7, 6, 5, 9, 8, 2, 1, 0, 4, 3],
  [8, 7, 6, 5, 9, 3, 2, 1, 0, 4],
  [9, 8, 7, 6, 5, 4, 3, 2, 1, 0],
];

const VERHOEFF_P: readonly (readonly number[])[] = [
  [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
  [1, 5, 7, 6, 2, 8, 3, 0, 9, 4],
  [5, 8, 0, 3, 7, 9, 6, 1, 4, 2],
  [8, 9, 1, 6, 0, 4, 3, 5, 2, 7],
  [9, 4, 5, 3, 1, 2, 6, 8, 7, 0],
  [4, 2, 8, 6, 5, 7, 3, 9, 0, 1],
  [2, 7, 9, 3, 8, 0, 6, 4, 1, 5],
  [7, 0, 4, 6, 9, 1, 3, 2, 5, 8],
];

/**
 * Verhoeff checksum validation.
 * Returns true when the digit string ends in a valid Verhoeff check digit.
 */
export function validateVerhoeff(value: string, _context?: string): boolean {
  if (!/^\d+$/.test(value)) {
    return false;
  }

  let checksum = 0;
  const digits = value.split("").reverse();

  for (let i = 0; i < digits.length; i++) {
    checksum = VERHOEFF_D[checksum][VERHOEFF_P[i % 8][Number(digits[i])]];
  }

  return checksum === 0;
}

/**
 * Indian Aadhaar number validator.
 * 12 digits, first digit 2-9, last digit is a Verhoeff check digit.
 *
 * References:
 * - Aadhaar Act 2016 s.3(4), inserted by Act 14 of 2019 s.4
 *   (twelve-digit identification number)
 * - UIDAI circular on Virtual ID (Verhoeff checksum "as in Aadhaar number")
 * - UIDAI Aadhaar seeding guidance (number cannot start with 0 or 1)
 *
 * This is a syntactic check and does not prove that UIDAI issued the number.
 */
export function validateAadhaar(aadhaar: string, _context?: string): boolean {
  // \s includes NBSP (U+00A0) and other whitespace.
  const cleaned = aadhaar.replace(/[\s-]/g, "");

  if (!/^[2-9]\d{11}$/.test(cleaned)) {
    return false;
  }

  return validateVerhoeff(cleaned);
}

/**
 * Indian Permanent Account Number (PAN) validator (format only).
 *
 * Official structure: AAAAA9999A
 * - characters 1-3: alphabetic series (AAA to ZZZ);
 * - character 4: holder status, one of A, B, C, F, G, H, J, L, P, T;
 * - character 5: first letter of surname (individual) or name (non-individual);
 * - characters 6-9: serial number from 0001 to 9999;
 * - character 10: alphabetic check character.
 *
 * The Income Tax Department does not publish the check-character algorithm, so
 * the tenth character is checked as a letter only. This is a structural check
 * and does not prove that the department issued the PAN.
 *
 * References:
 * - Income Tax Department FAQ, "How PAN is formed and how it gets its unique
 *   identity?"
 * - TRACES (Income Tax Department) FAQ, "PAN"
 */
export function validatePAN(pan: string, _context?: string): boolean {
  const cleaned = pan.toUpperCase();

  return /^[A-Z]{3}[ABCFGHJLPT][A-Z](?!0000)\d{4}[A-Z]$/.test(cleaned);
}

/**
 * Check digit for the German tax identification number (IdNr), calculated
 * from the first ten digits with the ELSTER algorithm.
 *
 * Internal helper: the ELSTER specification requires that a failed check must
 * not disclose the correct check digit outside the validator, so this helper
 * is not exported.
 *
 * Reference: ELSTER / Bayerisches Landesamt für Steuern, "Prüfung der Steuer-
 * und Steueridentifikationsnummer sowie der Ordnungskriterien bei der
 * Grundsteuer" (Stand 16 November 2026), section 2.2 (algorithm box, p. 8).
 */
function germanIdNrCheckDigit(firstTen: string): number {
  let product = 10;

  for (const char of firstTen) {
    let sum = (Number(char) + product) % 10;
    if (sum === 0) {
      sum = 10;
    }
    product = (2 * sum) % 11;
  }

  const check = 11 - product;
  return check === 10 ? 0 : check;
}

/**
 * German tax identification number (Steueridentifikationsnummer / IdNr)
 * validator.
 *
 * Rules (ELSTER specification, section 2.2):
 * - exactly eleven digits, contiguous or printed in the official 2-3-3-3 groups;
 * - no leading zero (leading zeros are reserved for test identification numbers);
 * - among the first ten digits, exactly one digit occurs twice or three times
 *   and every other digit occurs at most once;
 * - three equal digits must never stand at three directly consecutive positions;
 * - the eleventh digit must equal the ELSTER check digit calculated from the
 *   first ten digits.
 *
 * This is a syntactic check and does not prove that the BZSt issued the number.
 *
 * References:
 * - ELSTER / Bayerisches Landesamt für Steuern, "Prüfung der Steuer- und
 *   Steueridentifikationsnummer sowie der Ordnungskriterien bei der Grundsteuer"
 *   (Stand 16 November 2026), section 2.2
 * - Steueridentifikationsnummerverordnung (StIdV), section 1
 * - Abgabenordnung (AO), section 139b
 */
export function validateGermanTaxId(value: string, _context?: string): boolean {
  // Accept contiguous 11 digits or the official 2-3-3-3 groups separated by
  // inline whitespace (including NBSP and tabs). Hyphens, dots, line breaks and
  // other separator placements are rejected.
  const grouped =
    /^\d{2}[^\S\r\n\u2028\u2029]+\d{3}[^\S\r\n\u2028\u2029]+\d{3}[^\S\r\n\u2028\u2029]+\d{3}$/.test(
      value,
    );
  if (!/^\d{11}$/.test(value) && !grouped) {
    return false;
  }

  const cleaned = value.replace(/[^\S\r\n\u2028\u2029]/g, "");
  if (cleaned[0] === "0") {
    return false;
  }

  const body = cleaned.slice(0, 10);
  const counts = new Array<number>(10).fill(0);
  for (const char of body) {
    counts[Number(char)]++;
  }

  let repeatedDigits = 0;
  for (const count of counts) {
    if (count > 3) {
      return false;
    }
    if (count === 2 || count === 3) {
      repeatedDigits++;
    }
  }

  if (repeatedDigits !== 1) {
    return false;
  }

  // Three identical digits anywhere in the body are allowed only when they
  // are not all directly consecutive.
  if (/(\d)\1\1/.test(body)) {
    return false;
  }

  return germanIdNrCheckDigit(body) === Number(cleaned[10]);
}

/**
 * French social security number (NIR) validator, full 15-character form
 * (13-character NIR plus 2-digit check key).
 *
 * The INSEE XML schema defines the shape as `[0-9]{6}[0-9AB][0-9]{8}` and the
 * key as `97 - (N mod 97)`, where N is the 13-digit NIR with `A` replaced by
 * `0` and 1,000,000 subtracted, or `B` replaced by `0` and 2,000,000 subtracted
 * for Corsica. Leading sex digits, month codes and department semantics are
 * not validated because official sources leave provisional numbers, special
 * month codes and the handling of department letters unsettled.
 *
 * References:
 * - INSEE, "Identifiant d'individus : NIR" (XML schema and key formula)
 * - INSEE, "Numéro d'inscription au répertoire" definition
 * - Service-Public.fr, "Que signifie le numéro de Sécurité sociale ?"
 */
export function validateFrenchSocialSecurity(
  value: string,
  _context?: string,
): boolean {
  const upper = value.toUpperCase();

  // Accept only contiguous 15-character input or groups at the official
  // boundaries, separated by inline whitespace and/or one optional hyphen
  // (including the INSEE shape "1 21 12 77 131 232 - 50"). Line breaks,
  // dots and arbitrary separator placements are rejected.
  const grouped =
    /^\d(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{2}(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{2}(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d[0-9AB](?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{3}(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{3}(?:[^\S\r\n\u2028\u2029]*(?:-[^\S\r\n\u2028\u2029]*)?)\d{2}$/;
  if (!grouped.test(upper)) {
    return false;
  }

  const cleaned = upper.replace(/[^\S\r\n\u2028\u2029]|-/g, "");

  const body = cleaned.slice(0, 13);
  const key = cleaned.slice(13);

  let numeric = Number(body.replace(/[AB]/g, "0"));
  if (body.includes("A")) {
    numeric -= 1_000_000;
  } else if (body.includes("B")) {
    numeric -= 2_000_000;
  }

  const remainder = ((numeric % 97) + 97) % 97;
  const expectedKey = String(97 - remainder).padStart(2, "0");

  return key === expectedKey;
}

/**
 * Dutch Burgerservicenummer (BSN) validator.
 *
 * Rules:
 * - exactly nine digits, contiguous, with no separators;
 * - the 11-proof: 9*d0 + 8*d1 + ... + 2*d7 - d8 must be divisible by 11;
 * - the first three digits must contain at least one non-zero digit.
 *
 * Leading zeros are allowed. Official Dutch sources state that a BSN can
 * begin with one or more zeros and that an 8-digit BSN is padded with a
 * leading zero. Rejecting all leading zeros would miss valid BSNs. The
 * Belastingdienst rule requiring at least one non-zero digit among the first
 * three positions rejects 000... values such as 000000000.
 *
 * References:
 * - RvIG, Logisch Ontwerp BSN 2025.Q4 (11 November 2025), section I.2.3
 * - Belastingdienst, Gegevensspecificaties aangifte loonheffingen 2026/2027
 * - NederlandWereldwijd, "Over het burgerservicenummer (BSN) in het buitenland"
 * - Rijksoverheid, "Hoe kom ik aan een burgerservicenummer (bsn)?"
 */
export function validateDutchBSN(value: string, _context?: string): boolean {
  if (!/^\d{9}$/.test(value)) {
    return false;
  }

  if (value.startsWith("000")) {
    return false;
  }

  let sum = 0;
  for (let i = 0; i < 8; i++) {
    sum += Number(value[i]) * (9 - i);
  }
  sum -= Number(value[8]);

  return sum % 11 === 0;
}

/**
 * Calendar month/day helper shared by the Polish PESEL, Italian fiscal code
 * and Bulgarian EGN validators. Kept private to avoid changing unrelated
 * validators.
 */
function isValidPeselCalendarDate(
  year: number,
  month: number,
  day: number,
): boolean {
  if (month < 1 || month > 12 || day < 1) {
    return false;
  }

  const isLeapYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0;
  const daysInMonth = [
    31,
    isLeapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  return day <= daysInMonth[month - 1];
}

/**
 * Polish PESEL validator.
 *
 * Official rules:
 * - exactly eleven digits, contiguous, with no separators;
 * - positions 1-6 encode the birth date: two-digit year, month with century
 *   offset, and day;
 * - month offsets: 1800-1899 +80, 1900-1999 +0, 2000-2099 +20,
 *   2100-2199 +40, 2200-2299 +60 (the last two ranges appear in the
 *   official gov.pl service table; the Act text lists the first three);
 * - the encoded date must be a valid Gregorian calendar date, including leap
 *   years (1800, 1900, 2100 and 2200 are not leap years; 2000 is);
 * - positions 1-10 weighted by 1,3,7,9,1,3,7,9,1,3; the check digit is
 *   (10 - (sum mod 10)) mod 10, so a zero sum digit gives check digit 0;
 * - position 10 encodes sex and may be any digit (0-9 are all valid);
 *   checking consistency with another sex field is outside this validator.
 *
 * This is a syntactic check and does not prove that the Polish authority
 * issued the number.
 *
 * References:
 * - Ustawa z dnia 24 września 2010 r. o ewidencji ludności, article 15(2)
 *   (consolidated text, 2025)
 * - Rozporządzenie Ministra Spraw Wewnętrznych z dnia 4 stycznia 2012 r.
 *   w sprawie nadania lub zmiany numeru PESEL, section 7 (weights and check digit)
 * - gov.pl, "Czym jest numer PESEL" (updated 18 March 2026), month-offset table
 */
export function validatePolishPESEL(value: string, _context?: string): boolean {
  if (!/^\d{11}$/.test(value)) {
    return false;
  }

  const yearSuffix = Number(value.slice(0, 2));
  const encodedMonth = Number(value.slice(2, 4));
  const day = Number(value.slice(4, 6));

  let century: number;
  let month: number;

  if (encodedMonth >= 81 && encodedMonth <= 92) {
    century = 1800;
    month = encodedMonth - 80;
  } else if (encodedMonth >= 1 && encodedMonth <= 12) {
    century = 1900;
    month = encodedMonth;
  } else if (encodedMonth >= 21 && encodedMonth <= 32) {
    century = 2000;
    month = encodedMonth - 20;
  } else if (encodedMonth >= 41 && encodedMonth <= 52) {
    century = 2100;
    month = encodedMonth - 40;
  } else if (encodedMonth >= 61 && encodedMonth <= 72) {
    century = 2200;
    month = encodedMonth - 60;
  } else {
    return false;
  }

  if (!isValidPeselCalendarDate(century + yearSuffix, month, day)) {
    return false;
  }

  const weights = [1, 3, 7, 9, 1, 3, 7, 9, 1, 3];
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += Number(value[i]) * weights[i];
  }

  const expectedCheckDigit = (10 - (sum % 10)) % 10;
  return Number(value[10]) === expectedCheckDigit;
}

const SPANISH_NIF_LETTERS = "TRWAGMYFPDXBNJZSQVHLCKE";

/**
 * Spanish DNI/NIE (personal NIF) validator.
 *
 * Rules (Ministerio del Interior; Agencia Tributaria):
 * - DNI/NIF: eight digits (leading zeros are allowed) plus one control letter;
 * - NIE: X, Y or Z, seven digits, and one control letter;
 * - replace X/Y/Z with 0/1/2 for an NIE, divide the eight-digit number by 23,
 *   and take the letter at that remainder from TRWAGMYFPDXBNJZSQVHLCKE;
 * - the format is contiguous: spaces and hyphens are not part of the official
 *   DNI or NIE format.
 *
 * NIF K/L/M issued by the Agencia Tributaria for individuals without a DNI or
 * NIE has a different mixed format and is not covered here. Legacy 10-character
 * NIE cards are not covered; the current official format is nine characters.
 *
 * References:
 * - Ministerio del Interior, "Cálculo del dígito de control del NIF/NIE"
 * - Agencia Tributaria, "Personas físicas" (Modelo 036 guide, NIF composition)
 * - Agencia Tributaria, "Cómo identificarte mediante número de DNI o NIE"
 */
export function validateSpanishDNI(value: string, _context?: string): boolean {
  const normalized = value.toUpperCase();

  if (!/^(?:\d{8}|[XYZ]\d{7})[A-Z]$/.test(normalized)) {
    return false;
  }

  const body = normalized.slice(0, 8);
  const letter = normalized[8];
  const numeric =
    body[0] === "X"
      ? `0${body.slice(1)}`
      : body[0] === "Y"
        ? `1${body.slice(1)}`
        : body[0] === "Z"
          ? `2${body.slice(1)}`
          : body;

  const expectedLetter = SPANISH_NIF_LETTERS[Number(numeric) % 23];
  return letter === expectedLetter;
}

const ITALIAN_FISCAL_CODE_MONTH_LETTERS = "ABCDEHLMPRST";

// D.M. 23 December 1976, article 7, tables for odd and even positions.
const ITALIAN_FISCAL_CODE_ODD_VALUES: Readonly<
  Record<string, number | undefined>
> = {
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

const ITALIAN_FISCAL_CODE_EVEN_VALUES: Readonly<
  Record<string, number | undefined>
> = {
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

// D.M. 23 December 1976, article 6: omocodia digit-to-letter substitutions.
const ITALIAN_FISCAL_CODE_OMOCODIA_DIGITS: Readonly<
  Record<string, number | undefined>
> = {
  L: 0,
  M: 1,
  N: 2,
  P: 3,
  Q: 4,
  R: 5,
  S: 6,
  T: 7,
  U: 8,
  V: 9,
};

function decodeItalianFiscalCodeDigit(char: string): number {
  return ITALIAN_FISCAL_CODE_OMOCODIA_DIGITS[char] ?? Number(char);
}

function italianFiscalCodeCheckLetter(firstFifteen: string): string {
  let sum = 0;

  for (let i = 0; i < firstFifteen.length; i++) {
    const char = firstFifteen.charAt(i);
    const value =
      i % 2 === 0
        ? ITALIAN_FISCAL_CODE_ODD_VALUES[char]
        : ITALIAN_FISCAL_CODE_EVEN_VALUES[char];
    if (value === undefined) {
      return "";
    }
    sum += value;
  }

  return String.fromCharCode(65 + (sum % 26));
}

/**
 * Italian fiscal code (codice fiscale) validator for the 16-character
 * personal alphanumeric form.
 *
 * Rules (D.M. 23 December 1976, articles 2-7; Agenzia delle Entrate guidance):
 * - 16 contiguous characters: six letters (surname and name), two positions
 *   for the two-digit birth year, one month letter, two positions for the day
 *   and sex code, one letter plus three digits for the place code, and one
 *   final check letter;
 * - month letters are A, B, C, D, E, H, L, M, P, R, S, T for January to
 *   December;
 * - the day code is 01-31 for male codes and 41-71 for female codes (40 is
 *   added to the day);
 * - the encoded date must be a real calendar date; because the year has two
 *   digits, the validator uses 2000 + YY as the reference year, so 29 February
 *   is accepted when YY is divisible by 4 (including 00, i.e. 2000) and
 *   rejected otherwise; the 1900/2100 ambiguity for YY 00 is recorded as an
 *   open question;
 * - omocodia substitutions are accepted in the seven numeric positions (year,
 *   day and the three place digits) using the official table
 *   0=L, 1=M, 2=N, 3=P, 4=Q, 5=R, 6=S, 7=T, 8=U, 9=V; any subset of the
 *   seven positions is accepted pending the open question about the article 6
 *   "a partire da quella di destra" progression (all seven numeric positions
 *   can be letters, or only those to the right, or any other subset);
 * - the check letter is calculated over the first fifteen characters as
 *   written (including omocodia letters) with the article 7 tables and the
 *   sum modulo 26;
 * - the place code is checked syntactically only; no municipality or foreign
 *   state list is embedded.
 *
 * The 11-digit provisional numeric fiscal code (D.M. articles 8-10) is not
 * handled by this validator or pattern type. Lowercase input is accepted and
 * validated after uppercasing. This is a syntactic check and does not prove
 * that the Agenzia delle Entrate issued the code.
 *
 * References:
 * - D.M. 23 December 1976, Gazzetta Ufficiale 29 December 1976 n. 345,
 *   articles 2-7 (article 7 tables published in the Gazzetta Ufficiale)
 * - Agenzia delle Entrate, "Che cos'è il codice fiscale" (updated
 *   20 October 2026)
 * - Agenzia delle Entrate, "Codice fiscale e tessera sanitaria - risposte
 *   alle domande più frequenti"
 * - Agenzia delle Entrate, "Come risolvere i casi di omocodia" (2026)
 */
export function validateItalianFiscalCode(
  value: string,
  _context?: string,
): boolean {
  const code = value.toUpperCase();

  if (
    !/^[A-Z]{6}[0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{2}[A-Z][0-9LMNPQRSTUV]{3}[A-Z]$/.test(
      code,
    )
  ) {
    return false;
  }

  const month = ITALIAN_FISCAL_CODE_MONTH_LETTERS.indexOf(code.charAt(8)) + 1;
  if (month === 0) {
    return false;
  }

  const yearSuffix =
    decodeItalianFiscalCodeDigit(code.charAt(6)) * 10 +
    decodeItalianFiscalCodeDigit(code.charAt(7));
  const dayCode =
    decodeItalianFiscalCodeDigit(code.charAt(9)) * 10 +
    decodeItalianFiscalCodeDigit(code.charAt(10));

  let day: number;
  if (dayCode >= 1 && dayCode <= 31) {
    day = dayCode;
  } else if (dayCode >= 41 && dayCode <= 71) {
    day = dayCode - 40;
  } else {
    return false;
  }

  if (!isValidPeselCalendarDate(2000 + yearSuffix, month, day)) {
    return false;
  }

  return italianFiscalCodeCheckLetter(code.slice(0, 15)) === code.charAt(15);
}

/**
 * Bulgarian personal number (ЕГН / EGN) validator.
 *
 * Rules (Ordinance No. RD-02-20-9 of 21 May 2012, article 104):
 * - exactly ten digits;
 * - positions 1-6 encode the birth date YYMMDD; the month has 20 added for
 *   persons born up to 31 December 1899 (projected to 1800-1899 here), is
 *   unchanged for 1900-1999, and has 40 added for births from 2000 to 2099;
 *   the encoded date must be a real Gregorian
 *   date, including leap-year rules;
 * - positions 7-9 are a three-digit serial from 000 to 999; the ninth digit
 *   also encodes sex (even for men, odd for women), but this validator cannot
 *   check parity against a separate sex value;
 * - the tenth digit is the check digit: weights 2, 4, 8, 5, 10, 9, 7, 3, 6 on
 *   the first nine digits, the weighted sum is divided by 11, and a remainder
 *   of 10 becomes check digit 0 (so remainder 0 and remainder 10 both give 0).
 *
 * This is a syntactic check and does not prove that GRAO issued the number.
 *
 * References:
 * - Ordinance No. RD-02-20-9 of 21 May 2012 for the functioning of the
 *   Unified Civil Registration System, article 104 (consolidated text
 *   published by the General Directorate "Civil Registration and
 *   Administrative Services", GRAO)
 */
export function validateBulgarianEGN(
  value: string,
  _context?: string,
): boolean {
  if (!/^\d{10}$/.test(value)) {
    return false;
  }

  const yearSuffix = Number(value.slice(0, 2));
  const encodedMonth = Number(value.slice(2, 4));
  const day = Number(value.slice(4, 6));

  let century: number;
  let month: number;

  if (encodedMonth >= 41 && encodedMonth <= 52) {
    century = 2000;
    month = encodedMonth - 40;
  } else if (encodedMonth >= 1 && encodedMonth <= 12) {
    century = 1900;
    month = encodedMonth;
  } else if (encodedMonth >= 21 && encodedMonth <= 32) {
    century = 1800;
    month = encodedMonth - 20;
  } else {
    return false;
  }

  if (!isValidPeselCalendarDate(century + yearSuffix, month, day)) {
    return false;
  }

  const weights = [2, 4, 8, 5, 10, 9, 7, 3, 6];
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += Number(value.charAt(i)) * weights[i];
  }

  const expectedCheckDigit = (sum % 11) % 10;
  return Number(value.charAt(9)) === expectedCheckDigit;
}

function hungarianTaxIdCheckDigit(firstNine: string): number {
  let sum = 0;

  for (let i = 0; i < firstNine.length; i++) {
    sum += (i + 1) * Number(firstNine.charAt(i));
  }

  return sum % 11;
}

/**
 * Hungarian tax identification number (adóazonosító jel) validator.
 *
 * Rules (Act XX of 1996 on identification methods replacing the personal
 * identification number and the use of identification codes, Annex 1,
 * points 1-3):
 * - exactly ten contiguous digits;
 * - the first digit is the constant 8;
 * - digits 2-6 are the number of days since 1 January 1867; the Annex gives
 *   no birth-date range or day-0 convention, so they are not validated;
 * - digits 7-9 are a random serial number;
 * - the tenth digit is the remainder of the sum of (position × digit) for
 *   positions 1-9 divided by 11; a remainder of 10 is never issued, so any
 *   first-nine value with remainder 10 is rejected.
 *
 * This is a syntactic check and does not prove that NAV issued the number.
 *
 * References:
 * - Act XX of 1996 (1996. évi XX. törvény), Annex 1 (adóazonosító jel),
 *   points 1-3
 * - Same Act, consolidated text current 1 October 2026
 */
export function validateHungarianTaxId(
  value: string,
  _context?: string,
): boolean {
  if (!/^\d{10}$/.test(value) || value.charAt(0) !== "8") {
    return false;
  }

  const expectedCheckDigit = hungarianTaxIdCheckDigit(value.slice(0, 9));
  if (expectedCheckDigit === 10) {
    return false;
  }

  return Number(value.charAt(9)) === expectedCheckDigit;
}

function russianSnilsCheckNumber(firstNine: string): number {
  const weights = [9, 8, 7, 6, 5, 4, 3, 2, 1];
  let sum = 0;

  for (let i = 0; i < firstNine.length; i++) {
    sum += Number(firstNine.charAt(i)) * weights[i];
  }

  if (sum < 100) {
    return sum;
  }

  const remainder = sum % 101;
  return remainder === 100 ? 0 : remainder;
}

/**
 * Russian SNILS (insurance number of an individual personal account) validator.
 *
 * Rules:
 * - only the two official layouts `XXX-XXX-XXX-XX` and `XXX-XXX-XXX XX`
 *   (SFR Order No. 1462 of 17 November 2025, section 33); compact, tab,
 *   newline, double-space, NBSP and partial-grouping forms are rejected;
 * - the all-zero value `000-000-000 00` is rejected (ESKS validation page);
 * - for numbers above `001-001-998`, digits 10-11 are the check number
 *   (PFR information message of 21 February 2013, Annex section 8): weights
 *   9,8,7,6,5,4,3,2,1 on digits 1-9 from left to right; a weighted sum below
 *   100 is the check number; otherwise take the sum modulo 101 and map a
 *   remainder of 100 to 00;
 * - numbers at or below `001-001-998` skip the check-digit comparison, as the
 *   2013 PFR rule states. That threshold is not repeated in the current ESKS
 *   page or the 2025 SFR orders and remains a documented design choice;
 * - no "three identical consecutive digits" rule is enforced (no official
 *   source).
 *
 * This is a syntactic check and does not prove that the SFR issued the number.
 *
 * References:
 * - PFR information message of 21 February 2013, Annex approved
 *   28 January 2013, section 8
 * - ESKS (Gosuslugi), "Валидация"
 * - SFR Order No. 1462 of 17 November 2025, section 33 (formats)
 * - SFR Order No. 1463 of 17 November 2025 (verify check digits by the
 *   SNILS check-number algorithm)
 */
export function validateRussianSNILS(
  value: string,
  _context?: string,
): boolean {
  if (!/^\d{3}-\d{3}-\d{3}[ -]\d{2}$/.test(value)) {
    return false;
  }

  const digits = value.replace(/[ -]/g, "");
  if (digits === "00000000000") {
    return false;
  }

  const firstNine = digits.slice(0, 9);
  if (Number(firstNine) <= 1_001_998) {
    return true;
  }

  return russianSnilsCheckNumber(firstNine) === Number(digits.slice(9));
}

/**
 * Indian Elector Photo Identity Card (EPIC / Voter ID) validator.
 *
 * Official structure: ten characters, three letters (Functional Unique Serial
 * Number code) followed by seven digits (six-digit running serial and one
 * check digit). The Election Commission of India does not publish the
 * check-digit algorithm or the FUSN letter ranges, so validation is structural
 * only.
 *
 * Reference: Election Commission of India, Manual on Electoral Rolls,
 * section 14.4.1.
 */
export function validateIndianEPIC(epic: string, _context?: string): boolean {
  return /^[A-Z]{3}\d{7}$/.test(epic.toUpperCase());
}

/**
 * Indian driving licence number validator.
 *
 * Supports two official structures:
 * - current national 16-character format: two-letter state code, two-character
 *   authority code, issue type N/R/D, four-digit issue year, six-digit serial
 *   and one check digit;
 * - legacy Sarathi entry format: two-letter state code, two-digit RTO code,
 *   four-digit year and seven-digit serial (15 characters, or 16 characters
 *   with the official hyphen or space).
 *
 * Other separator placements are rejected.
 *
 * The check-digit algorithm is not published in the cited MoRTH document, so
 * the final digit is checked as a digit only. State codes, authority codes and
 * years are not validated semantically.
 *
 * References:
 * - Ministry of Road Transport and Highways, "Required Data Elements for
 *   Driver's License Card (First Issuance)", field 6 (DL Number)
 * - Parivahan, "Know Your Driving Licence Status" (entry format note)
 */
export function validateIndianDrivingLicense(
  value: string,
  _context?: string,
): boolean {
  const normalized = value.toUpperCase();

  // Legacy Sarathi entry format: SS + RR + YYYY + seven-digit serial,
  // contiguous or with the official hyphen or space.
  if (
    /^[A-Z]{2}\d{13}$/.test(normalized) ||
    /^[A-Z]{2}-\d{13}$/.test(normalized) ||
    /^[A-Z]{2}\d{2}[^\S\r\n\u2028\u2029]\d{11}$/.test(normalized)
  ) {
    return true;
  }

  // Current national format: SS + authority (2 chars) + N/R/D + year (4) +
  // serial (6) + check digit (1), contiguous or in the printed VIZ layout
  // SCACN-yyyy-123456C.
  return /^[A-Z]{2}[A-Z0-9]{2}[NRD](?:-\d{4}-\d{7}|\d{11})$/.test(normalized);
}

/**
 * Indian passport number validator.
 *
 * Documented structure: eight characters, one letter followed by seven digits.
 * No check digit is published. A two-letter and six-digit e-passport number
 * has been reported in press coverage but is not confirmed by an official
 * MEA specification, so it is not accepted here.
 *
 * References: Government of India receiving forms (Embassy of India, Yerevan;
 * BRIC BioE3) recorded in docs/pattern-research/missing-identifiers.md.
 */
export function validateIndianPassport(
  passport: string,
  _context?: string,
): boolean {
  return /^[A-Z]\d{7}$/.test(passport.toUpperCase());
}

/**
 * Indian ABHA (Ayushman Bharat Health Account) number validator.
 *
 * ABHA numbers are randomly generated 14-digit numbers with no published
 * check digit or internal structure. Only the 14-digit shape is enforced.
 * Accepted forms are contiguous digits, 2-4-4-4 or 4-4-4-2 groups with a
 * single inline space/NBSP or hyphen between groups. Other separator
 * placements, repeated separators and line breaks are rejected, matching the
 * detection pattern.
 *
 * References:
 * - Ayushman Bharat Digital Mission, ABHA FAQ (14-digit number)
 * - National Health Authority, ABHA V3 integrator guide (14-digit examples)
 */
export function validateIndianABHA(value: string, _context?: string): boolean {
  return (
    /^\d{14}$/.test(value) ||
    /^\d{2}(?:[^\S\r\n\u2028\u2029]|-)\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{4}$/.test(
      value,
    ) ||
    /^\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{4}(?:[^\S\r\n\u2028\u2029]|-)\d{2}$/.test(
      value,
    )
  );
}

/**
 * Indian Universal Account Number (UAN, EPFO) validator.
 *
 * EPFO documents the UAN as a 12-digit number. An older KYC file-structure
 * manual states that UANs follow the Verhoeff algorithm, but current official
 * EPFO pages only confirm the 12-digit format and no current official
 * specification of a check digit was located; the checksum is therefore not
 * enforced.
 *
 * References:
 * - EPFO FAQ, "What is the Universal Account Number?"
 * - EPFO FAQ, "What is UAN?"
 */
export function validateIndianUAN(value: string, _context?: string): boolean {
  return /^\d{12}$/.test(value);
}

/**
 * Argentina CUIT/CUIL — weighted mod-11 check digit.
 * Prefixes: 20, 23, 24, 27 (people); 30, 33, 34 (legal entities).
 * A result of 10 has no valid check digit and is rejected, matching ARCA's validator.
 */
export function validateArgentinaCUIT(
  cuit: string,
  _context?: string,
): boolean {
  const cleaned = cuit.replace(/[\s.-]/g, "");
  if (!/^\d{11}$/.test(cleaned)) {
    return false;
  }

  const validPrefixes = ["20", "23", "24", "27", "30", "33", "34"];
  if (!validPrefixes.includes(cleaned.substring(0, 2))) {
    return false;
  }

  const weights = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleaned[i], 10) * weights[i];
  }

  const result = 11 - (sum % 11);
  if (result === 10) {
    return false;
  }
  const checkDigit = result === 11 ? 0 : result;
  return checkDigit === parseInt(cleaned[10], 10);
}

/**
 * Colombia NIT — DIAN mod-11 verification digit (Orden Administrativa 4 de 1989).
 * The nine body digits are weighted from the right with 3, 7, 13 ... 41.
 */
export function validateColombiaNIT(nit: string, _context?: string): boolean {
  const cleaned = nit.replace(/[\s.-]/g, "");
  if (!/^\d{10}$/.test(cleaned)) {
    return false;
  }

  const weights = [3, 7, 13, 17, 19, 23, 29, 37, 41];
  const body = cleaned.substring(0, 9);
  let sum = 0;
  for (let i = 0; i < 9; i++) {
    sum += parseInt(body[8 - i], 10) * weights[i];
  }

  const remainder = sum % 11;
  const checkDigit = remainder < 2 ? remainder : 11 - remainder;
  return checkDigit === parseInt(cleaned[9], 10);
}

/**
 * Peru RUC — SUNAT mod-11 check digit.
 * Prefixes: 10, 15, 17, 20.
 */
export function validatePeruRUC(ruc: string, _context?: string): boolean {
  const cleaned = ruc.replace(/[\s.-]/g, "");
  if (!/^\d{11}$/.test(cleaned)) {
    return false;
  }

  const validPrefixes = ["10", "15", "17", "20"];
  if (!validPrefixes.includes(cleaned.substring(0, 2))) {
    return false;
  }

  const weights = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 10; i++) {
    sum += parseInt(cleaned[i], 10) * weights[i];
  }

  const checkDigit = (11 - (sum % 11)) % 10;
  return checkDigit === parseInt(cleaned[10], 10);
}

/**
 * Ecuador Cédula de Identidad — mod-10 check digit.
 * Provinces 01-24 plus 30 and 50 for citizens registered abroad; third digit 0-6.
 */
export function validateEcuadorCedula(
  cedula: string,
  _context?: string,
): boolean {
  const cleaned = cedula.replace(/[\s.-]/g, "");
  if (!/^\d{10}$/.test(cleaned)) {
    return false;
  }

  const province = parseInt(cleaned.substring(0, 2), 10);
  const validProvince =
    (province >= 1 && province <= 24) || province === 30 || province === 50;
  if (!validProvince) {
    return false;
  }

  if (parseInt(cleaned[2], 10) > 6) {
    return false;
  }

  let sum = 0;
  for (let i = 0; i < 9; i++) {
    let product = parseInt(cleaned[i], 10) * (i % 2 === 0 ? 2 : 1);
    if (product > 9) {
      product -= 9;
    }
    sum += product;
  }

  const checkDigit = (10 - (sum % 10)) % 10;
  return checkDigit === parseInt(cleaned[9], 10);
}

/**
 * Uruguay Cédula de Identidad — mod-10 check digit.
 * Seven body digits weighted by 2, 9, 8, 7, 6, 3, 4.
 */
export function validateUruguayCedula(
  cedula: string,
  _context?: string,
): boolean {
  const cleaned = cedula.replace(/[\s.-]/g, "");
  if (!/^\d{8}$/.test(cleaned)) {
    return false;
  }

  const weights = [2, 9, 8, 7, 6, 3, 4];
  let sum = 0;
  for (let i = 0; i < 7; i++) {
    sum += parseInt(cleaned[i], 10) * weights[i];
  }

  const checkDigit = (10 - (sum % 10)) % 10;
  return checkDigit === parseInt(cleaned[7], 10);
}

/**
 * Context-aware name validator to reduce false positives
 */
export function validateName(name: string, context: string): boolean {
  // Filter out common false positives
  const businessTerms = [
    "account",
    "company",
    "limited",
    "ltd",
    "inc",
    "corp",
    "monday",
    "tuesday",
    "wednesday",
    "thursday",
    "friday",
    "saturday",
    "sunday",
    "january",
    "february",
    "march",
    "april",
    "may",
    "june",
    "july",
    "august",
    "september",
    "october",
    "november",
    "december",
    "mr",
    "mrs",
    "ms",
    "dr",
    "sir",
    "madam",
    "lord",
    "lady",
    "personal",
    "sensitive",
    "information",
    "data",
    "details",
    "content",
    "document",
    "text",
    "example",
    "simple",
    "regular",
    "plain",
    "send",
    "reply",
    "reach",
    "write",
    "use",
    "contact",
    "message",
  ];

  const nameLower = name.toLowerCase();

  // Skip if it's a business term or common word
  if (
    businessTerms.some((term) => nameLower === term || nameLower.includes(term))
  ) {
    return false;
  }

  // Skip if it's all caps (likely an acronym)
  if (name === name.toUpperCase() && name.length <= 5) {
    return false;
  }

  // Skip single letter names
  if (name.length === 1) {
    return false;
  }

  // Check if appears in business context
  const contextLower = context.toLowerCase();
  if (
    contextLower.includes("company ") ||
    contextLower.includes("business ") ||
    contextLower.includes("organization") ||
    contextLower.includes("without any") ||
    contextLower.includes("simple text") ||
    contextLower.includes("plain text")
  ) {
    return false;
  }

  return true;
}

/**
 * Whether text has the shape of a deliverable email address, ignoring the
 * RFC 5321 length limits. Redaction uses this: an over-long address is still
 * personal data, even though no mail server would accept it.
 */
export function isEmailShaped(email: string): boolean {
  // Basic RFC 5322 compliant regex
  const emailRegex =
    /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

  if (!emailRegex.test(email)) {
    return false;
  }

  const domain = email.slice(email.indexOf("@") + 1);

  // Domain must have at least one dot
  if (!domain.includes(".")) {
    return false;
  }

  // TLD must be alphabetic or punycode
  const tld = domain.substring(domain.lastIndexOf(".") + 1);
  if (!/^(?:[a-zA-Z]{2,}|xn--[a-zA-Z0-9-]+)$/.test(tld)) {
    return false;
  }

  // Reject image file names such as icon@2x.png
  if (/^(?:png|jpe?g|gif|svg|webp|ico|bmp|avif|tiff?)$/i.test(tld)) {
    return false;
  }

  return true;
}

/**
 * Email validator: a well-formed address within the RFC 5321 limits
 * (local part at most 64 octets, domain at most 255).
 */
export function validateEmail(email: string, _context?: string): boolean {
  if (!isEmailShaped(email)) {
    return false;
  }

  const [local, domain] = email.split("@");

  return local.length <= 64 && domain.length <= 255;
}
