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
 * Australian Medicare card number — 8 digits, a check digit and a one-digit
 * issue number. The Australian Digital Health Agency Healthcare Identifiers
 * Service Conformance Profile v5.1 (DH-4289:2026, Appendix E) defines the
 * format, the first digit range 2-6 and the check digit: sum of the first
 * eight digits weighted 1, 3, 7, 9, 1, 3, 7, 9 modulo 10. Services Australia
 * documents the issue number as 1-9 (it reverts to 1 after 9). Accepts compact
 * digits or the printed 4-5-1 single ASCII-space grouping only. The optional
 * individual reference number (IRN) is a separate card field and is not part
 * of this value.
 */
export function validateAustralianMedicare(
  medicare: string,
  _context?: string,
): boolean {
  if (!/^(?:[2-6]\d{9}|[2-6]\d{3} \d{5} \d)$/.test(medicare)) {
    return false;
  }
  const cleaned = medicare.replace(/ /g, "");
  const weights = [1, 3, 7, 9, 1, 3, 7, 9];
  let sum = 0;
  for (let i = 0; i < 8; i++) {
    sum += parseInt(cleaned[i], 10) * weights[i];
  }
  const checkDigit = parseInt(cleaned[8], 10);
  const issueNumber = parseInt(cleaned[9], 10);
  return sum % 10 === checkDigit && issueNumber >= 1 && issueNumber <= 9;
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
 * Calendar date validity shared by national ID validators.
 */
function isValidCalendarDate(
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
 * South Africa ID number — 13 digits (YYMMDD SSSS C A Z).
 * Identification Regulations, 1998, regulation 3: birth date, gender/serial,
 * citizenship (0 SA citizen, 1 non-SA citizen; 2 refugee per the OECD TIN
 * guide), population-register index and control digit. The control digit is
 * the Luhn check digit (SARS External BRS MSC Appendix L). The index digit is
 * usually 8 or 9; SARS notes other values can occur, so it is not enforced.
 */
export function validateSouthAfricaID(id: string, _context?: string): boolean {
  const cleaned = id.replace(/[\s-]/g, "");
  if (!/^\d{13}$/.test(cleaned)) {
    return false;
  }

  // YYMMDD uses a two-digit year. 2000 + YY gives the same month lengths as
  // the 1900s except for 29 February 1900; 2000 was a leap year.
  const year = 2000 + parseInt(cleaned.substring(0, 2), 10);
  const month = parseInt(cleaned.substring(2, 4), 10);
  const day = parseInt(cleaned.substring(4, 6), 10);
  if (!isValidCalendarDate(year, month, day)) {
    return false;
  }

  const citizenship = cleaned[10];
  if (citizenship !== "0" && citizenship !== "1" && citizenship !== "2") {
    return false;
  }

  return validateLuhnDigits(cleaned);
}

/**
 * Egypt national ID — 14 digits
 * ([century][YY][MM][DD][governorate][serial][check]).
 * Executive Regulations of Civil Status Law 143/1994, article 3: century digit,
 * six-digit birth date, two-digit governorate of birth, four-digit serial and
 * an optional verification digit. Century 2 = 1900-1999, 3 = 2000-2099.
 * Governorate codes: 01-04, 11-19, 21-29, 31-35 and 88 (born outside Egypt).
 * The check digit algorithm is not published, so it is not enforced.
 */
const EGYPT_GOVERNORATE_CODES: ReadonlySet<string> = new Set([
  "01",
  "02",
  "03",
  "04",
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "21",
  "22",
  "23",
  "24",
  "25",
  "26",
  "27",
  "28",
  "29",
  "31",
  "32",
  "33",
  "34",
  "35",
  "88",
]);

export function validateEgyptNationalID(
  id: string,
  _context?: string,
): boolean {
  const cleaned = id.replace(/[\s-]/g, "");
  if (!/^\d{14}$/.test(cleaned)) {
    return false;
  }

  const century = cleaned[0];
  if (century !== "2" && century !== "3") {
    return false;
  }

  const year =
    (century === "2" ? 1900 : 2000) + parseInt(cleaned.substring(1, 3), 10);
  const month = parseInt(cleaned.substring(3, 5), 10);
  const day = parseInt(cleaned.substring(5, 7), 10);
  if (!isValidCalendarDate(year, month, day)) {
    return false;
  }

  return EGYPT_GOVERNORATE_CODES.has(cleaned.substring(7, 9));
}

/**
 * Saudi Arabia National ID / Iqama — 10 digits.
 * First digit 1 = Saudi national, 2 = resident (Iqama). NPHIES patient profile
 * rules BV-00797/BV-00798 define the 10-digit shape and leading digit. The
 * final digit is a Luhn (mod 10) check digit over all 10 digits, as documented
 * in SAP SuccessFactors validation rules and the Saudi DGA open-source Saudi
 * ID Validator. The Ministry did not publish a separate algorithm text.
 */
export function validateSaudiNationalID(
  id: string,
  _context?: string,
): boolean {
  const cleaned = id.replace(/[\s-]/g, "");
  if (!/^[12]\d{9}$/.test(cleaned)) {
    return false;
  }

  return validateLuhnDigits(cleaned);
}

/**
 * Saudi Arabia VAT registration number — 15 digits.
 * First and last digits are 3. ZATCA E-Invoice XML Implementation Standard
 * v1.2 rules BR-KSA-40 (seller) and BR-KSA-44 (buyer). No public check-digit
 * algorithm is published, so only the shape is validated.
 */
export function validateSaudiVATNumber(
  vat: string,
  _context?: string,
): boolean {
  const cleaned = vat.replace(/[\s-]/g, "");
  return /^3\d{13}3$/.test(cleaned);
}

/**
 * UAE Emirates ID — 15 digits (784-YYYY-NNNNNNN-C).
 * 784 is the UAE country code. u.ae, the ICP and DoH Abu Dhabi Standard 1
 * define the 15-digit shape. The final digit is a Luhn (mod 10, ISO/IEC
 * 7812-1) check digit documented by SAP SuccessFactors and used by industry
 * tooling. The ICP publishes no check-digit rule, so this validates shape and
 * checksum only and does not prove issuance.
 */
export function validateEmiratesID(id: string, _context?: string): boolean {
  const cleaned = id.replace(/[\s-]/g, "");
  if (!/^784\d{12}$/.test(cleaned)) {
    return false;
  }

  return validateLuhnDigits(cleaned);
}

/**
 * UAE VAT Tax Registration Number (TRN) — 15 digits.
 * PINT AE billing rule IBR-132-AE requires a VAT identifier of 15 digits
 * starting with 1 and ending with 03. The FTA states the TIN is the first 10
 * digits of the 15-digit TRN. No public check-digit algorithm is published, so
 * only the shape is validated.
 */
export function validateUAETRN(trn: string, _context?: string): boolean {
  const cleaned = trn.replace(/[\s-]/g, "");
  return /^1\d{12}03$/.test(cleaned);
}

/**
 * Israel Teudat Zehut — 9 digits.
 * Luhn variant: weights alternate 1,2 from the left across all nine digits and
 * the digit sum must be a multiple of 10 (equivalent to standard Luhn over
 * nine digits). The OECD TIN guide for Israel confirms nine numeric digits;
 * the Population and Immigration Authority publishes no formula, while public
 * guides and official forms require the check digit. The value 000000000
 * passes the checksum but is never issued, so it is rejected.
 */
export function validateIsraelID(id: string, _context?: string): boolean {
  const cleaned = id.replace(/[\s-]/g, "");
  if (!/^\d{9}$/.test(cleaned) || cleaned === "000000000") {
    return false;
  }

  return validateLuhnDigits(cleaned);
}

/**
 * Turkey T.C. Kimlik No — 11 digits.
 * Civil Registration Services Law No. 5490 and the NVİ data dictionary define
 * an 11-digit personal identity number. The first digit is non-zero; digit 10
 * is ((sum of digits 1,3,5,7,9) * 7 - sum of digits 2,4,6,8) mod 10; digit 11
 * is the sum of the first ten digits mod 10.
 */
export function validateTurkeyID(id: string, _context?: string): boolean {
  const cleaned = id.replace(/[\s-]/g, "");
  if (!/^[1-9]\d{10}$/.test(cleaned)) {
    return false;
  }

  const digits = cleaned.split("").map(Number);
  const oddSum = digits[0] + digits[2] + digits[4] + digits[6] + digits[8];
  const evenSum = digits[1] + digits[3] + digits[5] + digits[7];
  const tenth = (((oddSum * 7 - evenSum) % 10) + 10) % 10;
  const eleventh =
    digits.slice(0, 10).reduce((sum, digit) => sum + digit, 0) % 10;

  return digits[9] === tenth && digits[10] === eleventh;
}

/**
 * Japan My Number (individual number) — 12 digits.
 * Cabinet Order No. 155 of 2014, Article 6: an 11-digit number followed by a
 * one-digit check digit. Ordinance No. 85 of 2014, Article 5: number the 11
 * body digits from the right as P1..P11, weight them with Qn = n + 1 for
 * 1 <= n <= 6 and Qn = n - 5 for 7 <= n <= 11 (left to right the weights are
 * 6, 5, 4, 3, 2, 7, 6, 5, 4, 3, 2), sum the products, take the remainder mod
 * 11, and use 0 when the remainder is 0 or 1; otherwise use 11 - remainder.
 * Shape and checksum only; it does not prove that a number was issued.
 */
export function validateJapaneseMyNumber(
  value: string,
  _context?: string,
): boolean {
  const cleaned = value.replace(/[\s-]/g, "");
  if (!/^\d{12}$/.test(cleaned)) {
    return false;
  }

  const weights = [6, 5, 4, 3, 2, 7, 6, 5, 4, 3, 2];
  let sum = 0;
  for (let i = 0; i < 11; i++) {
    sum += parseInt(cleaned[i], 10) * weights[i];
  }

  const remainder = sum % 11;
  const checkDigit = remainder <= 1 ? 0 : 11 - remainder;
  return checkDigit === parseInt(cleaned[11], 10);
}

/**
 * Japan Corporate Number (法人番号) — 13 digits.
 * Cabinet Order No. 155 of 2014, Article 35 and Ministry of Finance Ordinance
 * No. 70 of 2014, Article 2: a 12-digit base number preceded by a one-digit
 * check digit. Number the base digits from the right as P1..P12 and weight
 * them with Qn = 1 for odd n and Qn = 2 for even n; the check digit is
 * 9 - (sum of Pn * Qn mod 9), which is always 1 to 9 and is the first digit.
 * Corporate numbers are public identifiers; validation checks shape and
 * checksum only and does not prove registration.
 */
export function validateJapaneseCorporateNumber(
  value: string,
  _context?: string,
): boolean {
  const cleaned = value.replace(/[\s-]/g, "");
  if (!/^\d{13}$/.test(cleaned)) {
    return false;
  }

  let sum = 0;
  for (let i = 0; i < 12; i++) {
    const digit = parseInt(cleaned[12 - i], 10);
    const weight = (i + 1) % 2 === 1 ? 1 : 2;
    sum += digit * weight;
  }

  const checkDigit = 9 - (sum % 9);
  return checkDigit === parseInt(cleaned[0], 10);
}

/**
 * New Zealand IRD number — 8 or 9 digits.
 * Inland Revenue "Payroll calculations and business rules specification"
 * (2026-2027), IRD number validation: a 7- or 8-digit base number plus a
 * trailing check digit. The valid range is 10,000,000 to 200,000,000 (the
 * upper limit increased from 150,000,000 in 2026). Drop the check digit and
 * left-pad a 7-digit base to 8 digits. Primary weights from left to right are
 * 3, 2, 7, 6, 5, 4, 3, 2. A remainder of 0 gives check digit 0; otherwise the
 * check digit is 11 - remainder. If that is 10, recalculate with the secondary
 * weights 7, 4, 3, 2, 5, 2, 7, 6; a second 10 makes the number invalid.
 * Eight-digit IRD numbers are written with a leading zero in nine-digit
 * fields, so leading zeros are accepted.
 */
export function validateNewZealandIRD(
  value: string,
  _context?: string,
): boolean {
  const cleaned = value.replace(/[\s-]/g, "");
  if (!/^\d{8,9}$/.test(cleaned)) {
    return false;
  }

  const numeric = parseInt(cleaned, 10);
  if (numeric < 10_000_000 || numeric > 200_000_000) {
    return false;
  }

  const base = cleaned.slice(0, -1).padStart(8, "0");
  const digits = base.split("").map(Number);

  const calculate = (weights: number[]): number => {
    let sum = 0;
    for (let i = 0; i < 8; i++) {
      sum += digits[i] * weights[i];
    }
    const remainder = sum % 11;
    return remainder === 0 ? 0 : 11 - remainder;
  };

  let checkDigit = calculate([3, 2, 7, 6, 5, 4, 3, 2]);
  if (checkDigit === 10) {
    checkDigit = calculate([7, 4, 3, 2, 5, 2, 7, 6]);
  }
  if (checkDigit === 10) {
    return false;
  }

  return checkDigit === parseInt(cleaned.slice(-1), 10);
}

/**
 * Indonesia NIK (Nomor Induk Kependudukan) — 16 digits.
 * Government Regulation No. 40 of 2019 (PP 40/2019), Article 31: six-digit
 * region code (province, regency/city, district), six-digit birth date
 * DDMMYY with 40 added to the day for women, and four-digit serial from SIAK.
 * Article 32(3) defines the NIT for citizens abroad as "99", a three-digit
 * country code and a one-digit representative code, followed by the same
 * birth date and serial. Province codes follow Ministry of Home Affairs region
 * codes (11 to 96; 38 provinces per Kepmendagri 300.2.2-2138 of 2025). No
 * check digit is published, so this checks shape, province/NIT prefix,
 * calendar date and female day offset only. Regency, district, country and
 * representative codes and the serial are not checked, and a valid shape does
 * not prove issuance.
 */
const INDONESIA_PROVINCE_CODES: ReadonlySet<string> = new Set([
  "11",
  "12",
  "13",
  "14",
  "15",
  "16",
  "17",
  "18",
  "19",
  "21",
  "31",
  "32",
  "33",
  "34",
  "35",
  "36",
  "51",
  "52",
  "53",
  "61",
  "62",
  "63",
  "64",
  "65",
  "71",
  "72",
  "73",
  "74",
  "75",
  "76",
  "81",
  "82",
  "91",
  "92",
  "93",
  "94",
  "95",
  "96",
]);

export function validateIndonesiaNIK(
  value: string,
  _context?: string,
): boolean {
  const cleaned = value.replace(/[\s-]/g, "");
  if (!/^\d{16}$/.test(cleaned)) {
    return false;
  }

  const province = cleaned.substring(0, 2);
  if (province !== "99" && !INDONESIA_PROVINCE_CODES.has(province)) {
    return false;
  }

  const dayPart = parseInt(cleaned.substring(6, 8), 10);
  let day = dayPart;
  if (dayPart >= 41 && dayPart <= 71) {
    day = dayPart - 40;
  } else if (dayPart < 1 || dayPart > 31) {
    return false;
  }

  const month = parseInt(cleaned.substring(8, 10), 10);
  const year = 2000 + parseInt(cleaned.substring(10, 12), 10);
  return isValidCalendarDate(year, month, day);
}

/**
 * Thailand national ID (เลขประจำตัวประชาชน) — 13 digits.
 * Department of Provincial Administration data standard and the OECD TIN
 * guide for Thailand define the 13-digit layout: digit 1 person category,
 * digits 2-5 registration office, digits 6-12 sequence, and digit 13 a check
 * digit calculated with the same method as DOPA numbers. The published MOD 11
 * formula multiplies the first 12 digits by 13, 12, ..., 2, then takes
 * (11 - (sum mod 11)) mod 10. The first digit is 1-8 for citizen categories,
 * but a 2018 BORA regulation also assigns 00-prefixed 13-digit numbers to
 * certain registered foreign workers, so the first digit is not restricted.
 * Shape and check digit only; it does not prove issuance.
 */
export function validateThailandNationalID(
  value: string,
  _context?: string,
): boolean {
  const cleaned = value.replace(/[\s-]/g, "");
  if (!/^\d{13}$/.test(cleaned)) {
    return false;
  }

  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(cleaned[i], 10) * (13 - i);
  }

  const checkDigit = (11 - (sum % 11)) % 10;
  return checkDigit === parseInt(cleaned[12], 10);
}

/**
 * Malaysia MyKad / National Registration Identity Card number — 12 digits.
 * National Registration Regulations 1990 define the 12-digit number: YYMMDD
 * birth date, two-digit place-of-birth code, three-digit serial and one-digit
 * gender code. Jabatan Pendaftaran Negara (JPN) publishes the state codes
 * (01-16, 21-59 and 82 state unknown) and country codes (60-68, 71, 72,
 * 74-79, 83-93, 98 and 99). JPN publishes no check digit, so validation
 * covers shape, calendar date, place-of-birth code and context only; the
 * serial and final digit are not checked. The two-digit year is treated as
 * 2000 + YY for leap-year purposes (29 February 1900 would be accepted, but
 * 2000 was a leap year). A valid shape does not prove issuance.
 */
function isMalaysiaPlaceOfBirthCode(code: string): boolean {
  const numeric = parseInt(code, 10);
  return (
    (numeric >= 1 && numeric <= 16) ||
    (numeric >= 21 && numeric <= 59) ||
    (numeric >= 60 && numeric <= 68) ||
    numeric === 71 ||
    numeric === 72 ||
    (numeric >= 74 && numeric <= 79) ||
    numeric === 82 ||
    (numeric >= 83 && numeric <= 93) ||
    numeric === 98 ||
    numeric === 99
  );
}

export function validateMalaysiaMyKad(
  value: string,
  _context?: string,
): boolean {
  const cleaned = value.replace(/[\s-]/g, "");
  if (!/^\d{12}$/.test(cleaned)) {
    return false;
  }

  const year = 2000 + parseInt(cleaned.substring(0, 2), 10);
  const month = parseInt(cleaned.substring(2, 4), 10);
  const day = parseInt(cleaned.substring(4, 6), 10);
  if (!isValidCalendarDate(year, month, day)) {
    return false;
  }

  return isMalaysiaPlaceOfBirthCode(cleaned.substring(6, 8));
}

/**
 * South Korean Resident Registration Number (RRN) — 13 digits.
 * Resident Registration Act Enforcement Rule, Article 2 (amended 5 October
 * 2020) defines a 13-digit number showing birth date, sex and other data.
 * Since October 2020 the six digits after the sex digit are random, so the
 * former mod-11 check digit is not enforced. Digit 7 is the sex/century
 * digit: 1/2 for men/women born 1900-1999 and 3/4 for those born 2000-2099;
 * the birth date is checked with the indicated century. Numbers with 5-8
 * (foreigner or overseas-resident numbers) are outside this RRN pattern.
 */
export function validateSouthKoreanRRN(
  value: string,
  _context?: string,
): boolean {
  const cleaned = value.replace(/[\s-]/g, "");
  if (!/^\d{13}$/.test(cleaned)) {
    return false;
  }

  const sexCentury = cleaned[6];
  if (sexCentury < "1" || sexCentury > "4") {
    return false;
  }

  const year =
    (sexCentury <= "2" ? 1900 : 2000) + parseInt(cleaned.substring(0, 2), 10);
  const month = parseInt(cleaned.substring(2, 4), 10);
  const day = parseInt(cleaned.substring(4, 6), 10);
  return isValidCalendarDate(year, month, day);
}

/**
 * Kazakhstan Individual Identification Number (IIN / ИИН / ЖСН) — 12 digits.
 * Ministry of Internal Affairs Order No. 521 of 29 June 2023 (registered with
 * the Ministry of Justice, No. 32942), paragraph 2: a unique combination of
 * 12 digits whose 12th digit is a check digit. The check digit is the sum of
 * digits 1-11 weighted 1, 2, ..., 11 modulo 11. If the result is 10, the sum
 * is recalculated with the weights 3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 2; a
 * result of 0-9 is the check digit. The current order prints the formula and
 * the second weight sequence; the first weight sequence 1-11 and the rule
 * that a number giving 10 in both cycles is not used are printed in the 2003
 * national-register programme (Government Decree No. 565 of 11 June 2003,
 * section 5, as amended by Government Decree No. 352 of 30 April 2007). The
 * current rules link the 12 digits to no personal data: Government Decree
 * No. 853 of 26 August 2013 removed the birth-date and sex structure, and the
 * Ministry of Internal Affairs states that a mismatch with the birth date is
 * not an error. Validation checks shape and check digit only; it does not
 * check birth dates, sex or issuance.
 */
export function validateKazakhstanIIN(
  value: string,
  _context?: string,
): boolean {
  if (!/^\d{12}$/.test(value)) {
    return false;
  }

  const primaryWeights = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const secondaryWeights = [3, 4, 5, 6, 7, 8, 9, 10, 11, 1, 2];

  const checksum = (weights: number[]): number => {
    let sum = 0;
    for (let i = 0; i < 11; i++) {
      sum += parseInt(value[i], 10) * weights[i];
    }
    return sum % 11;
  };

  let checkDigit = checksum(primaryWeights);
  if (checkDigit === 10) {
    checkDigit = checksum(secondaryWeights);
  }
  if (checkDigit === 10) {
    return false;
  }

  return checkDigit === parseInt(value[11], 10);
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
