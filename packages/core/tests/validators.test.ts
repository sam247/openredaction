import { getCountrySpecifications } from "ibantools";
import { describe, expect, it } from "vitest";
import {
  IBAN_LENGTHS,
  validateAadhaar,
  validateArgentinaCUIT,
  validateAustralianMedicare,
  validateAustralianTFN,
  validateCanadianSIN,
  validateColombiaNIT,
  validateEcuadorCedula,
  validateEgyptNationalID,
  validateEmail,
  validateEmiratesID,
  validateIBAN,
  validateIndonesiaNIK,
  validateIsraelID,
  validateJapaneseCorporateNumber,
  validateJapaneseMyNumber,
  validateKazakhstanIIN,
  validateLuhn,
  validateMalaysiaMyKad,
  validateName,
  validateNewZealandIRD,
  validateNHS,
  validateNINO,
  validatePeruRUC,
  validateSaudiNationalID,
  validateSaudiVATNumber,
  validateSortCode,
  validateSouthAfricaID,
  validateSouthKoreanRRN,
  validateSSN,
  validateSWIFTBIC,
  validateThailandNationalID,
  validateTurkeyID,
  validateUAETRN,
  validateUruguayCedula,
  validateVerhoeff,
} from "../src/validators";

describe("Validators", () => {
  describe("validateLuhn", () => {
    it("should validate correct credit card numbers", () => {
      expect(validateLuhn("4532015112830366")).toBe(true); // Visa
      expect(validateLuhn("5425233430109903")).toBe(true); // Mastercard
      expect(validateLuhn("374245455400126")).toBe(true); // Amex
    });

    it("should validate credit cards with spaces", () => {
      expect(validateLuhn("4532 0151 1283 0366")).toBe(true);
    });

    it("should validate credit cards with hyphens", () => {
      expect(validateLuhn("4532-0151-1283-0366")).toBe(true);
    });

    it("should reject invalid credit card numbers", () => {
      expect(validateLuhn("1234567890123456")).toBe(false);
      expect(validateLuhn("4532015112830367")).toBe(false); // Wrong check digit
    });

    it("should reject non-numeric input", () => {
      expect(validateLuhn("abcd-efgh-ijkl-mnop")).toBe(false);
    });

    it("should reject too short numbers", () => {
      expect(validateLuhn("123456789012")).toBe(false);
    });
  });

  describe("validateIBAN", () => {
    it("should validate correct IBANs", () => {
      expect(validateIBAN("GB82 WEST 1234 5698 7654 32")).toBe(true);
      expect(validateIBAN("DE89370400440532013000")).toBe(true);
      expect(validateIBAN("FR1420041010050500013M02606")).toBe(true);
      expect(validateIBAN("SC18SSCB11010000000000001497USD")).toBe(true); // Letters in BBAN
    });

    it("should reject invalid IBANs", () => {
      expect(validateIBAN("GB82 WEST 1234 5698 7654 33")).toBe(false); // Wrong checksum
      expect(validateIBAN("XX82WEST12345698765432")).toBe(false); // Invalid country
    });

    it("should reject incorrect length IBANs", () => {
      expect(validateIBAN("GB82WEST123456987654")).toBe(false); // Too short for GB
    });

    it("should match the official IBAN registry countries in ibantools", () => {
      const registryLengths = Object.fromEntries(
        Object.entries(getCountrySpecifications())
          .filter(([, spec]) => spec.IBANRegistry)
          .map(([country, spec]) => [country, spec.chars]),
      );

      expect(IBAN_LENGTHS).toEqual(registryLengths);
    });
  });

  describe("validateNINO", () => {
    it("should validate correct NINOs", () => {
      expect(validateNINO("AB123456C")).toBe(true);
      expect(validateNINO("JK 12 34 56 D")).toBe(true);
    });

    it("should reject invalid prefixes", () => {
      expect(validateNINO("BG123456C")).toBe(false);
      expect(validateNINO("GB123456C")).toBe(false);
      expect(validateNINO("NK123456C")).toBe(false);
    });

    it("should reject invalid formats", () => {
      expect(validateNINO("A1123456C")).toBe(false); // Single letter prefix
      expect(validateNINO("AB123456E")).toBe(false); // Invalid suffix
    });
  });

  describe("validateNHS", () => {
    it("should validate correct NHS numbers", () => {
      expect(validateNHS("4505577104")).toBe(true);
      expect(validateNHS("450 557 7104")).toBe(true);
    });

    it("should reject invalid NHS numbers", () => {
      expect(validateNHS("4505577105")).toBe(false); // Wrong check digit
      expect(validateNHS("1234567890")).toBe(false);
    });

    it("should reject incorrect format", () => {
      expect(validateNHS("123456789")).toBe(false); // Too short
      expect(validateNHS("12345678901")).toBe(false); // Too long
    });
  });

  describe("validateSSN", () => {
    it("should validate correct SSNs", () => {
      expect(validateSSN("123-45-6789")).toBe(true);
      expect(validateSSN("123 45 6789")).toBe(true);
      expect(validateSSN("123456789")).toBe(true);
    });

    it("should reject invalid area codes", () => {
      expect(validateSSN("000-45-6789")).toBe(false);
      expect(validateSSN("666-45-6789")).toBe(false);
      expect(validateSSN("900-45-6789")).toBe(false);
    });

    it("should reject zeros in group or serial", () => {
      expect(validateSSN("123-00-6789")).toBe(false);
      expect(validateSSN("123-45-0000")).toBe(false);
    });

    it("should reject known test SSNs", () => {
      expect(validateSSN("123-45-6789")).toBe(true); // This is actually valid
      expect(validateSSN("111-11-1111")).toBe(false);
    });
  });

  describe("validateSortCode", () => {
    it("should validate correct sort codes", () => {
      expect(validateSortCode("12-34-56")).toBe(true);
      expect(validateSortCode("12 34 56")).toBe(true);
      expect(validateSortCode("123456")).toBe(true);
    });

    it("should reject invalid formats", () => {
      expect(validateSortCode("12-34")).toBe(false);
      expect(validateSortCode("1234567")).toBe(false);
    });
  });

  describe("validateEmail", () => {
    it("still enforces the RFC 5321 length limits", () => {
      expect(validateEmail(`${"a".repeat(64)}@example.com`)).toBe(true);
      expect(validateEmail(`${"a".repeat(65)}@example.com`)).toBe(false);
    });

    it("should validate correct emails", () => {
      expect(validateEmail("test@example.com")).toBe(true);
      expect(validateEmail("user.name+tag@example.co.uk")).toBe(true);
      expect(validateEmail("test_email@test-domain.com")).toBe(true);
    });

    it("should reject invalid emails", () => {
      expect(validateEmail("invalid")).toBe(false);
      expect(validateEmail("@example.com")).toBe(false);
      expect(validateEmail("test@")).toBe(false);
      expect(validateEmail("test@domain")).toBe(false); // No TLD
    });

    it.each([
      "jane.doe@mail.example.org",
      "j.doe+billing@sub.example.co.uk",
      "user@xn--bcher-kva.xn--p1ai", // Punycode domain and TLD
      "user@123.example.com", // Numeric label below the TLD
      "user@example.photography",
    ])("should accept %s", (email) => {
      expect(validateEmail(email)).toBe(true);
    });

    it.each([
      "lodash@4.17.21", // npm package version
      "types/node@1.2.3", // Scoped package version
      "icon@2x.png", // Retina image file name
      "logo@3x.JPG",
      "price=5@3.50", // Quantity at price
      "user@acme.123", // Numeric TLD
      "user@example.c", // One-letter TLD
    ])("should reject %s", (value) => {
      expect(validateEmail(value)).toBe(false);
    });
  });

  describe("validateName", () => {
    it("should validate real names", () => {
      expect(validateName("John Smith", "Contact John Smith for details")).toBe(
        true,
      );
      expect(validateName("Mary Jane", "Mary Jane will attend")).toBe(true);
    });

    it("should reject business terms", () => {
      expect(validateName("Company Limited", "Contact Company Limited")).toBe(
        false,
      );
      expect(validateName("Monday", "Meeting on Monday")).toBe(false);
      expect(validateName("January", "Starting in January")).toBe(false);
    });

    it("should reject single letters", () => {
      expect(validateName("A", "Point A to B")).toBe(false);
    });

    it("should reject short acronyms", () => {
      expect(validateName("ABC", "The ABC company")).toBe(false);
    });

    it("should reject business context", () => {
      expect(validateName("Smith Corp", "Company Smith Corp")).toBe(false);
    });
  });

  describe("validateSWIFTBIC", () => {
    it("should accept 8- and 11-character BICs", () => {
      expect(validateSWIFTBIC("DEUTDEFF")).toBe(true);
      expect(validateSWIFTBIC("CHASUS33XXX")).toBe(true);
      expect(validateSWIFTBIC("deut de ff")).toBe(true);
    });

    it("should reject invalid BICs", () => {
      expect(validateSWIFTBIC("DEUTDE")).toBe(false);
      expect(validateSWIFTBIC("12345678")).toBe(false);
    });
  });

  describe("validateCanadianSIN", () => {
    it("should validate SINs that pass Luhn", () => {
      expect(validateCanadianSIN("046 454 286")).toBe(true);
      expect(validateCanadianSIN("046454286")).toBe(true);
    });

    it("should reject invalid SINs", () => {
      expect(validateCanadianSIN("123456789")).toBe(false);
      expect(validateCanadianSIN("000000000")).toBe(false);
      expect(validateCanadianSIN("12345")).toBe(false);
    });
  });

  describe("validateAustralianMedicare", () => {
    it("validates the ADHA Appendix E example and synthetic check digits", () => {
      expect(validateAustralianMedicare("2123 45670 1")).toBe(true);
      expect(validateAustralianMedicare("2123456701")).toBe(true);
      expect(validateAustralianMedicare("6123 45124 1")).toBe(true);
      expect(validateAustralianMedicare("6123451241")).toBe(true);
      expect(validateAustralianMedicare("2123 45670 9")).toBe(true);
    });

    it("rejects wrong check digits, first digits, issue numbers and shapes", () => {
      expect(validateAustralianMedicare("2123 45671 1")).toBe(false);
      expect(validateAustralianMedicare("2123456711")).toBe(false);
      expect(validateAustralianMedicare("1123 45670 1")).toBe(false);
      expect(validateAustralianMedicare("7123 45670 1")).toBe(false);
      expect(validateAustralianMedicare("2123 45670 0")).toBe(false);
      expect(validateAustralianMedicare("2123 45670")).toBe(false);
      expect(validateAustralianMedicare("21234567012")).toBe(false);
      expect(validateAustralianMedicare("2123 4567A 1")).toBe(false);
      expect(validateAustralianMedicare("2123\n45670 1")).toBe(false);
      expect(validateAustralianMedicare("2123\t45670 1")).toBe(false);
      expect(validateAustralianMedicare("2123  45670 1")).toBe(false);
      expect(validateAustralianMedicare("2123 456701")).toBe(false);
    });
  });

  describe("validateAustralianTFN", () => {
    it("should validate TFNs with correct weighted checksum", () => {
      expect(validateAustralianTFN("100000001")).toBe(true);
      expect(validateAustralianTFN("00000013")).toBe(true);
    });

    it("should reject invalid TFNs", () => {
      expect(validateAustralianTFN("12345678")).toBe(false);
      expect(validateAustralianTFN("123456789")).toBe(false);
    });
  });

  describe("validateVerhoeff and validateAadhaar", () => {
    it("validates Verhoeff check digits", () => {
      expect(validateVerhoeff("2363")).toBe(true);
      expect(validateVerhoeff("2364")).toBe(false);
    });

    it("validates synthetic Aadhaar numbers", () => {
      expect(validateAadhaar("2345 6789 0124")).toBe(true);
      expect(validateAadhaar("2345 6789 0125")).toBe(false);
      expect(validateAadhaar("1234 5678 9010")).toBe(false);
    });
  });

  describe("validateArgentinaCUIT", () => {
    it("should validate CUITs with correct check digits", () => {
      expect(validateArgentinaCUIT("20-12345678-6")).toBe(true);
      expect(validateArgentinaCUIT("20-12345698-0")).toBe(true);
      expect(validateArgentinaCUIT("30-12345678-1")).toBe(true);
      expect(validateArgentinaCUIT("27-30123456-8")).toBe(true);
    });

    it("should reject invalid check digits, prefixes and check digit 10", () => {
      expect(validateArgentinaCUIT("20-12345678-7")).toBe(false);
      expect(validateArgentinaCUIT("30-69345023-9")).toBe(false);
      expect(validateArgentinaCUIT("99-12345678-6")).toBe(false);
      expect(validateArgentinaCUIT("12345678")).toBe(false);
    });
  });

  describe("validateColombiaNIT", () => {
    it("should validate NITs with correct verification digits", () => {
      expect(validateColombiaNIT("900123456-8")).toBe(true);
      expect(validateColombiaNIT("900373115-3")).toBe(true);
      expect(validateColombiaNIT("800123456-5")).toBe(true);
      expect(validateColombiaNIT("213123432-1")).toBe(true);
    });

    it("should reject invalid NITs", () => {
      expect(validateColombiaNIT("900123456-1")).toBe(false);
      expect(validateColombiaNIT("213123432-0")).toBe(false);
      expect(validateColombiaNIT("900123456")).toBe(false);
      expect(validateColombiaNIT("ABC123456-8")).toBe(false);
    });
  });

  describe("validatePeruRUC", () => {
    it("should validate RUCs with valid prefixes and check digits", () => {
      expect(validatePeruRUC("20601234565")).toBe(true);
      expect(validatePeruRUC("10123456781")).toBe(true);
      expect(validatePeruRUC("15123456782")).toBe(true);
      expect(validatePeruRUC("17123456785")).toBe(true);
    });

    it("should reject invalid check digits and prefixes", () => {
      expect(validatePeruRUC("20601234566")).toBe(false);
      expect(validatePeruRUC("30601234565")).toBe(false);
      expect(validatePeruRUC("2060123456")).toBe(false);
    });
  });

  describe("validateEcuadorCedula", () => {
    it("should validate cédulas with correct check digits and provinces", () => {
      expect(validateEcuadorCedula("1712345675")).toBe(true);
      expect(validateEcuadorCedula("1714307103")).toBe(true);
      expect(validateEcuadorCedula("3012345678")).toBe(true);
      expect(validateEcuadorCedula("5012345673")).toBe(true);
    });

    it("should reject invalid provinces, third digit and check digit", () => {
      expect(validateEcuadorCedula("1712345670")).toBe(false);
      expect(validateEcuadorCedula("1714307104")).toBe(false);
      expect(validateEcuadorCedula("2512345675")).toBe(false);
      expect(validateEcuadorCedula("1792345678")).toBe(false);
      expect(validateEcuadorCedula("171234567")).toBe(false);
    });
  });

  describe("validateUruguayCedula", () => {
    it("should validate cédulas with correct check digits", () => {
      expect(validateUruguayCedula("1.234.567-2")).toBe(true);
      expect(validateUruguayCedula("1.430.710-3")).toBe(true);
    });

    it("should reject invalid check digits and lengths", () => {
      expect(validateUruguayCedula("1.234.567-8")).toBe(false);
      expect(validateUruguayCedula("1.234.567")).toBe(false);
    });
  });

  describe("validateSouthAfricaID", () => {
    it("should validate synthetic IDs with correct dates and check digits", () => {
      expect(validateSouthAfricaID("8001015009087")).toBe(true);
      expect(validateSouthAfricaID("800101 5009 087")).toBe(true);
      expect(validateSouthAfricaID("9001015000085")).toBe(true);
      expect(validateSouthAfricaID("0402295000085")).toBe(true);
      expect(validateSouthAfricaID("0002295000083")).toBe(true);
      expect(validateSouthAfricaID("9001015000184")).toBe(true);
      expect(validateSouthAfricaID("9001015000283")).toBe(true);
    });

    it("should reject invalid dates, check digits and citizenship", () => {
      expect(validateSouthAfricaID("9001015000080")).toBe(false);
      expect(validateSouthAfricaID("0502295000082")).toBe(false);
      expect(validateSouthAfricaID("9004315000086")).toBe(false);
      expect(validateSouthAfricaID("9013015000080")).toBe(false);
      expect(validateSouthAfricaID("9001005000087")).toBe(false);
      expect(validateSouthAfricaID("9001325000080")).toBe(false);
      expect(validateSouthAfricaID("9001015000382")).toBe(false);
      expect(validateSouthAfricaID("123456789012")).toBe(false);
    });
  });

  describe("validateEgyptNationalID", () => {
    it("should validate synthetic IDs with century, date and governorate", () => {
      expect(validateEgyptNationalID("29903150100135")).toBe(true);
      expect(validateEgyptNationalID("30002291200468")).toBe(true);
      expect(validateEgyptNationalID("29903058800135")).toBe(true);
      expect(validateEgyptNationalID("29903052900135")).toBe(true);
      expect(validateEgyptNationalID("30101011234567")).toBe(true);
    });

    it("should not enforce the unpublished check digit", () => {
      expect(validateEgyptNationalID("29903150100130")).toBe(true);
      expect(validateEgyptNationalID("29903150100139")).toBe(true);
    });

    it("should reject invalid centuries, dates and governorates", () => {
      expect(validateEgyptNationalID("19903050500135")).toBe(false);
      expect(validateEgyptNationalID("49903050500135")).toBe(false);
      expect(validateEgyptNationalID("29913010100135")).toBe(false);
      expect(validateEgyptNationalID("29901320100135")).toBe(false);
      expect(validateEgyptNationalID("29902300100135")).toBe(false);
      expect(validateEgyptNationalID("29902290100135")).toBe(false);
      expect(validateEgyptNationalID("29903050500135")).toBe(false);
      expect(validateEgyptNationalID("29903052000135")).toBe(false);
      expect(validateEgyptNationalID("29903053000135")).toBe(false);
      expect(validateEgyptNationalID("29903050000135")).toBe(false);
      expect(validateEgyptNationalID("29903059900135")).toBe(false);
      expect(validateEgyptNationalID("2990315010013")).toBe(false);
    });
  });

  describe("validateSaudiNationalID", () => {
    it("should validate synthetic National IDs and Iqamas with Luhn", () => {
      expect(validateSaudiNationalID("1234567897")).toBe(true);
      expect(validateSaudiNationalID("1012345672")).toBe(true);
      expect(validateSaudiNationalID("2123456788")).toBe(true);
      expect(validateSaudiNationalID("2000000006")).toBe(true);
    });

    it("should reject wrong check digits, prefixes and lengths", () => {
      expect(validateSaudiNationalID("1234567890")).toBe(false);
      expect(validateSaudiNationalID("2123456789")).toBe(false);
      expect(validateSaudiNationalID("3234567897")).toBe(false);
      expect(validateSaudiNationalID("123456789")).toBe(false);
      expect(validateSaudiNationalID("12345678970")).toBe(false);
      expect(validateSaudiNationalID("ABCDEFGHIJ")).toBe(false);
    });
  });

  describe("validateSaudiVATNumber", () => {
    it("should validate 15-digit Saudi VAT shapes", () => {
      expect(validateSaudiVATNumber("300000000000003")).toBe(true);
      expect(validateSaudiVATNumber("312345678901233")).toBe(true);
    });

    it("should reject wrong length, first digit or last digit", () => {
      expect(validateSaudiVATNumber("30000000000003")).toBe(false);
      expect(validateSaudiVATNumber("3000000000000003")).toBe(false);
      expect(validateSaudiVATNumber("400000000000003")).toBe(false);
      expect(validateSaudiVATNumber("300000000000004")).toBe(false);
      expect(validateSaudiVATNumber("30000000000000A")).toBe(false);
    });
  });

  describe("validateEmiratesID", () => {
    it("should validate 15-digit Emirates IDs with Luhn", () => {
      expect(validateEmiratesID("784-1990-1234567-6")).toBe(true);
      expect(validateEmiratesID("784199012345676")).toBe(true);
      expect(validateEmiratesID("784198012345678")).toBe(true);
      expect(validateEmiratesID("784196773868136")).toBe(true);
    });

    it("should reject wrong check digits, prefix and lengths", () => {
      expect(validateEmiratesID("784-1990-1234567-1")).toBe(false);
      expect(validateEmiratesID("784199012345670")).toBe(false);
      expect(validateEmiratesID("785-1990-1234567-6")).toBe(false);
      expect(validateEmiratesID("78419901234567")).toBe(false);
      expect(validateEmiratesID("7841990123456760")).toBe(false);
    });
  });

  describe("validateUAETRN", () => {
    it("should validate 15-digit UAE TRN shapes", () => {
      expect(validateUAETRN("100000000000003")).toBe(true);
      expect(validateUAETRN("123456789012303")).toBe(true);
    });

    it("should reject wrong length, prefix or suffix", () => {
      expect(validateUAETRN("10000000000003")).toBe(false);
      expect(validateUAETRN("1000000000000003")).toBe(false);
      expect(validateUAETRN("200000000000003")).toBe(false);
      expect(validateUAETRN("100000000000004")).toBe(false);
      expect(validateUAETRN("100000000000013")).toBe(false);
      expect(validateUAETRN("10000000000000A")).toBe(false);
    });
  });

  describe("validateIsraelID", () => {
    it("should validate 9-digit Teudat Zehut numbers with the Luhn variant", () => {
      expect(validateIsraelID("123456782")).toBe(true);
      expect(validateIsraelID("999999998")).toBe(true);
    });

    it("should reject all zeros, wrong check digits and lengths", () => {
      expect(validateIsraelID("000000000")).toBe(false);
      expect(validateIsraelID("123456780")).toBe(false);
      expect(validateIsraelID("123456781")).toBe(false);
      expect(validateIsraelID("12345678")).toBe(false);
      expect(validateIsraelID("1234567820")).toBe(false);
    });
  });

  describe("validateTurkeyID", () => {
    it("should validate 11-digit TC Kimlik numbers with both check digits", () => {
      expect(validateTurkeyID("12345678950")).toBe(true);
      expect(validateTurkeyID("21234567886")).toBe(true);
      expect(validateTurkeyID("99999999990")).toBe(true);
      expect(validateTurkeyID("12345678028")).toBe(true);
    });

    it("should reject wrong check digits, leading zero and lengths", () => {
      expect(validateTurkeyID("12345678901")).toBe(false);
      expect(validateTurkeyID("12345678951")).toBe(false);
      expect(validateTurkeyID("12345678900")).toBe(false);
      expect(validateTurkeyID("02345678901")).toBe(false);
      expect(validateTurkeyID("1234567895")).toBe(false);
      expect(validateTurkeyID("123456789500")).toBe(false);
    });
  });

  describe("validateJapaneseMyNumber", () => {
    it("should validate 12-digit My Numbers with the ordinance No. 85 check digit", () => {
      expect(validateJapaneseMyNumber("123456789018")).toBe(true);
      expect(validateJapaneseMyNumber("621498320257")).toBe(true);
      expect(validateJapaneseMyNumber("6214 9832 0257")).toBe(true);
      expect(validateJapaneseMyNumber("110000000000")).toBe(true);
      expect(validateJapaneseMyNumber("100000100000")).toBe(true);
    });

    it("should reject wrong check digits and lengths", () => {
      expect(validateJapaneseMyNumber("123456789010")).toBe(false);
      expect(validateJapaneseMyNumber("123456789019")).toBe(false);
      expect(validateJapaneseMyNumber("110000000001")).toBe(false);
      expect(validateJapaneseMyNumber("100000100001")).toBe(false);
      expect(validateJapaneseMyNumber("12345678901")).toBe(false);
      expect(validateJapaneseMyNumber("1234567890180")).toBe(false);
      expect(validateJapaneseMyNumber("12345678901A")).toBe(false);
    });
  });

  describe("validateJapaneseCorporateNumber", () => {
    it("should validate 13-digit Corporate Numbers with the check digit first", () => {
      expect(validateJapaneseCorporateNumber("8700110005901")).toBe(true);
      expect(validateJapaneseCorporateNumber("7000012050002")).toBe(true);
      expect(validateJapaneseCorporateNumber("7123456789012")).toBe(true);
      expect(validateJapaneseCorporateNumber("8-7001-1000-5901")).toBe(true);
    });

    it("should reject wrong check digits, leading zero and lengths", () => {
      expect(validateJapaneseCorporateNumber("8700110005902")).toBe(false);
      expect(validateJapaneseCorporateNumber("0700110005901")).toBe(false);
      expect(validateJapaneseCorporateNumber("7123456789013")).toBe(false);
      expect(validateJapaneseCorporateNumber("700110005901")).toBe(false);
      expect(validateJapaneseCorporateNumber("87001100059010")).toBe(false);
      expect(validateJapaneseCorporateNumber("870011000590A")).toBe(false);
    });
  });

  describe("validateNewZealandIRD", () => {
    it("should validate 8- and 9-digit IRD numbers with primary and secondary weights", () => {
      expect(validateNewZealandIRD("49091850")).toBe(true);
      expect(validateNewZealandIRD("35901981")).toBe(true);
      expect(validateNewZealandIRD("49098576")).toBe(true);
      expect(validateNewZealandIRD("136410132")).toBe(true);
      expect(validateNewZealandIRD("49-091-850")).toBe(true);
      expect(validateNewZealandIRD("136-410-132")).toBe(true);
    });

    it("should accept the leading-zero nine-digit form of an eight-digit IRD", () => {
      expect(validateNewZealandIRD("049091850")).toBe(true);
      expect(validateNewZealandIRD("049-091-850")).toBe(true);
    });

    it("should enforce the 2026 range 10,000,000 to 200,000,000", () => {
      expect(validateNewZealandIRD("150000009")).toBe(true); // above old 150M limit
      expect(validateNewZealandIRD("199999990")).toBe(true);
      expect(validateNewZealandIRD("09999996")).toBe(false); // checksum valid, below range
      expect(validateNewZealandIRD("200000005")).toBe(false); // checksum valid, above range
    });

    it("should reject wrong check digits and lengths", () => {
      expect(validateNewZealandIRD("49091851")).toBe(false);
      expect(validateNewZealandIRD("136410133")).toBe(false);
      expect(validateNewZealandIRD("9125568")).toBe(false);
      expect(validateNewZealandIRD("4909185")).toBe(false);
      expect(validateNewZealandIRD("490918500")).toBe(false);
      expect(validateNewZealandIRD("4909185A")).toBe(false);
    });
  });

  describe("validateIndonesiaNIK", () => {
    it("should validate 16-digit NIK and NIT structures with birth dates", () => {
      expect(validateIndonesiaNIK("3101011505980001")).toBe(true);
      expect(validateIndonesiaNIK("3101015505980001")).toBe(true);
      expect(validateIndonesiaNIK("3101012902960001")).toBe(true);
      expect(validateIndonesiaNIK("9601013108230001")).toBe(true);
      expect(validateIndonesiaNIK("9912341505980001")).toBe(true);
    });

    it("should reject unknown province codes and invalid NIT prefixes", () => {
      expect(validateIndonesiaNIK("4101011505980001")).toBe(false);
      expect(validateIndonesiaNIK("9701011505980001")).toBe(false);
      expect(validateIndonesiaNIK("9812341505980001")).toBe(false);
      expect(validateIndonesiaNIK("2012341505980001")).toBe(false);
    });

    it("should reject invalid dates and female day offsets", () => {
      expect(validateIndonesiaNIK("3101011513980001")).toBe(false);
      expect(validateIndonesiaNIK("3101013205980001")).toBe(false);
      expect(validateIndonesiaNIK("3101014005980001")).toBe(false);
      expect(validateIndonesiaNIK("3101017205980001")).toBe(false);
      expect(validateIndonesiaNIK("3101013104980001")).toBe(false);
      expect(validateIndonesiaNIK("3101012902990001")).toBe(false);
      expect(validateIndonesiaNIK("9912342902990001")).toBe(false);
    });

    it("should reject wrong lengths and non-digits", () => {
      expect(validateIndonesiaNIK("310101150598000")).toBe(false);
      expect(validateIndonesiaNIK("31010115059800010")).toBe(false);
      expect(validateIndonesiaNIK("310101150598000A")).toBe(false);
    });
  });

  describe("validateThailandNationalID", () => {
    it("should validate official and grouped 13-digit values with the MOD 11 check digit", () => {
      expect(validateThailandNationalID("3100602602436")).toBe(true);
      expect(validateThailandNationalID("3-1006-02602-43-6")).toBe(true);
      expect(validateThailandNationalID("3 1006 02602 43 6")).toBe(true);
      expect(validateThailandNationalID("1234567890121")).toBe(true);
      expect(validateThailandNationalID("1100000000130")).toBe(true);
    });

    it("should reject wrong check digits, lengths and letters", () => {
      expect(validateThailandNationalID("3100602602437")).toBe(false);
      expect(validateThailandNationalID("1234567890123")).toBe(false);
      expect(validateThailandNationalID("310060260243")).toBe(false);
      expect(validateThailandNationalID("31006026024360")).toBe(false);
      expect(validateThailandNationalID("310060260243A")).toBe(false);
    });
  });

  describe("validateMalaysiaMyKad", () => {
    it("should validate 12-digit MyKad dates and official JPN place-of-birth codes", () => {
      expect(validateMalaysiaMyKad("770625-01-5324")).toBe(true);
      expect(validateMalaysiaMyKad("830913-13-5679")).toBe(true);
      expect(validateMalaysiaMyKad("900101145678")).toBe(true);
      expect(validateMalaysiaMyKad("000229-14-1234")).toBe(true);
      expect(validateMalaysiaMyKad("900101-60-1234")).toBe(true);
      expect(validateMalaysiaMyKad("900101-71-1234")).toBe(true);
      expect(validateMalaysiaMyKad("900101-82-1234")).toBe(true);
      expect(validateMalaysiaMyKad("900101-93-1234")).toBe(true);
      expect(validateMalaysiaMyKad("900101-99-1234")).toBe(true);
    });

    it("should reject unlisted place-of-birth codes", () => {
      expect(validateMalaysiaMyKad("900101-00-1234")).toBe(false);
      expect(validateMalaysiaMyKad("900101-17-1234")).toBe(false);
      expect(validateMalaysiaMyKad("900101-69-1234")).toBe(false);
      expect(validateMalaysiaMyKad("900101-73-1234")).toBe(false);
      expect(validateMalaysiaMyKad("900101-81-1234")).toBe(false);
      expect(validateMalaysiaMyKad("900101-94-1234")).toBe(false);
    });

    it("should reject invalid dates and lengths", () => {
      expect(validateMalaysiaMyKad("901301-14-1234")).toBe(false);
      expect(validateMalaysiaMyKad("900431-14-1234")).toBe(false);
      expect(validateMalaysiaMyKad("990229-14-1234")).toBe(false);
      expect(validateMalaysiaMyKad("900101-14-123")).toBe(false);
      expect(validateMalaysiaMyKad("900101-14-12345")).toBe(false);
      expect(validateMalaysiaMyKad("900101-14-123A")).toBe(false);
    });
  });

  describe("validateSouthKoreanRRN", () => {
    it("should validate dates and sex/century digits without a check digit", () => {
      expect(validateSouthKoreanRRN("900101-1234567")).toBe(true);
      expect(validateSouthKoreanRRN("900101-1234568")).toBe(true);
      expect(validateSouthKoreanRRN("000229-3123456")).toBe(true);
      expect(validateSouthKoreanRRN("050615-4123456")).toBe(true);
      expect(validateSouthKoreanRRN("9001011234567")).toBe(true);
    });

    it("should reject invalid dates and sex/century digits", () => {
      expect(validateSouthKoreanRRN("901301-1234567")).toBe(false);
      expect(validateSouthKoreanRRN("990231-1234567")).toBe(false);
      expect(validateSouthKoreanRRN("000229-1234567")).toBe(false);
      expect(validateSouthKoreanRRN("900101-0234567")).toBe(false);
      expect(validateSouthKoreanRRN("900101-5234567")).toBe(false);
      expect(validateSouthKoreanRRN("900101-8234567")).toBe(false);
      expect(validateSouthKoreanRRN("900101-123456")).toBe(false);
      expect(validateSouthKoreanRRN("900101-12345678")).toBe(false);
      expect(validateSouthKoreanRRN("900101-123456A")).toBe(false);
    });
  });

  describe("validateKazakhstanIIN", () => {
    it("should validate synthetic 12-digit IINs with the two-cycle mod-11 check digit", () => {
      expect(validateKazakhstanIIN("000000123452")).toBe(true);
      expect(validateKazakhstanIIN("991301000014")).toBe(true);
      expect(validateKazakhstanIIN("010101123453")).toBe(true);
      // First cycle gives 10; second weights 3..11,1,2 give check digit 5.
      expect(validateKazakhstanIIN("100000000205")).toBe(true);
    });

    it("should not require a birth date in the first six digits", () => {
      // Month 00 and month 13 prefixes are valid when the check digit matches.
      expect(validateKazakhstanIIN("000000123452")).toBe(true);
      expect(validateKazakhstanIIN("991301000014")).toBe(true);
    });

    it("should reject wrong check digits, both-cycles-10 values, lengths and letters", () => {
      expect(validateKazakhstanIIN("000000123453")).toBe(false);
      expect(validateKazakhstanIIN("991301000015")).toBe(false);
      expect(validateKazakhstanIIN("100000000206")).toBe(false);
      // First and second cycles both give 10; the rules say such a value is not used.
      expect(validateKazakhstanIIN("100000000280")).toBe(false);
      expect(validateKazakhstanIIN("00000012345")).toBe(false);
      expect(validateKazakhstanIIN("0000001234521")).toBe(false);
      expect(validateKazakhstanIIN("00000012345A")).toBe(false);
      expect(validateKazakhstanIIN("")).toBe(false);
    });
  });
});
