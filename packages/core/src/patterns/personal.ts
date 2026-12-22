/**
 * Personal PII patterns (emails, names, etc.)
 */

import type { PIIPattern } from "../types";
import { isEmailShaped, validateName } from "../validators";

const STREET_SUFFIX =
  /^(?:Street|St|Road|Rd|Avenue|Ave|Lane|Ln|Drive|Dr|Close|Way|Place|Court|Crescent|Terrace|Boulevard|Blvd|Square|Gardens|Hill|Row|Mews)\.?$/;

const SQL_KEYWORD =
  /^(?:SELECT|DISTINCT|FROM|WHERE|AND|OR|NOT|NULL|IS|IN|LIKE|BETWEEN|JOIN|LEFT|RIGHT|INNER|OUTER|ON|AS|GROUP|ORDER|BY|HAVING|LIMIT|OFFSET|ASC|DESC|COUNT|SUM|AVG|INSERT|INTO|VALUES|UPDATE|SET|DELETE|UNION|ALL)$/;

const SALUTATION =
  "(?:Mr|Mrs|Ms|Miss|Dr|Prof|Professor|Sir|Madam|Lady|Lord|Rev|Father|Sister|Brother)";

// Words that keep their period inside a name: titles ("Lt. Gen. Smith") and old
// given-name abbreviations ("Wm. Shakespeare").
const ABBREVIATION =
  "(?:Prof|Profa|Pr|Rev|Fr|Capt|Sgt|Maj|Cpl|Lt|Col|Gen|Brig|Gov|Sen|Rep|Det|Insp|Supt|Mx|Sr|Sra|Srta|Hr|Mme|Mlle|Hon|Adm|Pvt|Ing|Atty|Wm|Geo|Chas|Thos|Robt|Jas)\\.";

// "St. John", "Ste. Marie". Not "Baker St. What": there "St." ends the sentence.
const SAINT =
  "Ste?\\.(?=\\s{1,3}(?!(?:What|Where|When|Which|Who|Why|How|The|This|That|These|There|It|Is|Are|He|She|We|They|You|My|Do|Does|Did|Can|Could|Would|Should|Please|And|But|If|In|On|At)\\b)[A-Z][a-z])";

// A hyphenated Korean given name: one romanised syllable on each side ("Yoon-ah",
// "Dong-hyun"). The syllable shape is what keeps "In London-based" out.
const KOREAN_GIVEN_NAME =
  "(?:(?:[BDGHJKLMNPRSTWY]|[CS]h)[aeiouwy]{1,4}|[AEIOUWY][aeiouwy]{0,3})(?:ng|[bghklmnprt])?-(?:[bdghjklmnprstwy]|[cs]h)?[aeiouwy]{1,4}(?:ng|[bghklmnprt])?\\b";

// Opening words that never start a name. "Im" and "In" are also Korean surnames.
const OPENING_WORD = `(?:(?:Contact|Call|Email|Ask|Tell|Thank|Thanks|Dear|Hi|Hello|Hey|Please|Ping|Message|Text|Mein|Meine|Welche)\\s|I[mn]\\s(?!\\s{0,2}${KOREAN_GIVEN_NAME}))`;

// "Maria Lopez No. 123", "Maria Lopez Passport No. 123": the name ends before the label.
const NUMBER_LABEL =
  "(?:(?:Order|Invoice|Account|Passport|Licen[cs]e|Customer|Reference|Policy|Bestellung|Rechnung|Konto|Kunden|Vertrag|Ausweis)\\s{1,3})?N[or]\\b";

const PARTICLE =
  "(?:van|von|der|den|de|del|della|da|di|du|la|le|bin|binti|al|el|ter|ten)(?=(?:\\s{1,3}(?:van|von|der|den|de|la|le)){0,2}\\s{1,3}[A-Z])";

const NAME_WORD = "[A-Z][a-z'’-]+|[A-Z]{2,}";

const NAME_REGEX = new RegExp(
  `\\b(?:${SALUTATION}\\.?\\s{1,3})?(?!${OPENING_WORD})` +
    `((?:${NAME_WORD}|(?<!°)(?:[A-Z]\\.){1,3}|${ABBREVIATION}|(?<=\\b${SALUTATION}\\.?\\s{1,3})${SAINT})` +
    `(?:\\s{1,3}(?!${NUMBER_LABEL})(?:${ABBREVIATION}|${SAINT}|${NAME_WORD}|(?:[A-Z]\\.){1,3}|${PARTICLE})){1,4})` +
    "(?:\\s{1,3}(?:Jr|Sr|II|III|IV|PhD|MD|Esq|DDS|DVM|MBA|CPA)\\.?)?\\b",
  "g",
);

export const personalPatterns: PIIPattern[] = [
  {
    type: "EMAIL",
    // RFC 5321 caps a domain at 255 octets and "@" ends a run of these
    // characters, so a real address never starts 256+ characters into one.
    // Refusing such starts keeps a run with no "@" from being rescanned at
    // every position (quadratic) without bounding the local part, which
    // would leave part of an over-long one unredacted.
    regex:
      /(?<![a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]{256})\b[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*\b/g,
    priority: 100,
    validator: (value: string, context: string) => {
      // Shape only: an address too long for RFC 5321 is still personal data.
      if (!isEmailShaped(value)) {
        return false;
      }

      // Reject test/example keywords (allow legitimate test cases)
      const rejectKeywords = /your\.email|placeholder|fake/i;
      const isLegitimateTest =
        /test|sample|demo|spec|api|reference|guide|template|documentation/i.test(
          context,
        );
      if (rejectKeywords.test(context) && !isLegitimateTest) {
        return false;
      }

      // Allow common test domains in legitimate test contexts
      const testDomains =
        /@test\.com|@example\.com|@sample\.com|@demo\.com|@fake\.com|@placeholder\.com/i;
      if (testDomains.test(value)) {
        const legitimateTestContext =
          /test|spec|api|reference|guide|template|documentation|john\+|!!!|\+tag|john@/i.test(
            context + value,
          );
        if (!legitimateTestContext) {
          return false;
        }
      }

      return true;
    },
    placeholder: "[EMAIL_{n}]",
    description: "Email address",
    severity: "high",
  },
  {
    type: "NAME",
    // Title-case or ALL-CAPS words. Lowercase words are only allowed as surname
    // particles before a capitalised word ("Jan van der Berg"); allowing any
    // lowercase word turned phrases like "Refund request" or "Call me on" into names.
    // A period is only allowed after an initial, an abbreviation or "St." ("J. Smith",
    // "Lt. Gen. Smith", "Robert St. John"), so a match can't run across a sentence end
    // ("Bitwarden. What"). "°C." is a unit, not an initial. The salutations at the start
    // are left out of the match; the abbreviations let "Sgt. Smith" count as two words.
    // Opening words like "In" are skipped here, not in the validator, so the match
    // moves one word on and "Meine Kollegin Anna Schmidt" keeps the name.
    regex: NAME_REGEX,
    priority: 50,
    validator: (value: string, context: string) => {
      const words = value.trim().split(/\s+/);
      const capsWords = words.filter((w) => /^[A-Z]{2,}$/.test(w)).length;

      // "Patient SSN": a Title-case word next to an acronym, not a name
      if (capsWords > 0 && capsWords < words.length) {
        return false;
      }
      // "U.S. E.U.": initials only, not a name
      if (words.every((w) => /^(?:[A-Z]\.)+$/.test(w))) {
        return false;
      }
      // "ORDER BY": SQL keywords, not a name
      if (words.every((w) => SQL_KEYWORD.test(w))) {
        return false;
      }
      // "Baker Street": an address, not a person
      if (STREET_SUFFIX.test(words[words.length - 1])) {
        return false;
      }
      // Sentence starters are capitalised, so they match the name pattern.
      const first = value.trim().split(/\s+/)[0] ?? "";
      if (
        /^(?:how|what|what's|whats|where|which|who|why|when|give|can|could|should|would|is|are|was|were|do|does|did|please|explain|write|convert|solve|tell|show|help|make|let|list|find|check|compare|describe|summarize|rewrite|the|a|an|la|le|les|el|los|las|die|der|das|un|une|una|mi|ma|mon|mes|my|our|your|this|that|these|those|por|como|cómo|we|i|me|us)$/i.test(
          first.replace(/['’]s$/i, ""),
        )
      ) {
        return false;
      }

      // Git dates start with a weekday and month abbreviation, e.g. "Thu Jul".
      if (
        /^(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)$/i.test(
          value.trim(),
        )
      ) {
        return false;
      }

      // Basic name validation
      if (!validateName(value, context)) {
        return false;
      }

      // Reject test/example keywords
      const rejectKeywords =
        /example|test|sample|demo|fake|placeholder|john\s+doe|jane\s+smith/i;
      if (rejectKeywords.test(context) || rejectKeywords.test(value)) {
        return false;
      }

      // Reject common business terms that might match
      const businessTerms =
        /\b(company|corporation|inc|llc|ltd|corp|organization|business|enterprise|firm|agency)\b/i;
      if (businessTerms.test(context)) {
        return false;
      }

      return true;
    },
    placeholder: "[NAME_{n}]",
    description:
      "Person name with salutations/suffixes (handles case variations)",
    severity: "high",
  },
  {
    type: "EMPLOYEE_ID",
    regex:
      /\b(?:EMPLOYEE|EMPL|EMP)[_\s-]?(?:ID|NUM(?:BER)?)?[:\s-]*(?=[A-Z]*\d)([A-Z0-9]{4,10})\b/gi,
    priority: 90,
    placeholder: "[EMPLOYEE_ID_{n}]",
    description: "Employee ID",
    severity: "medium",
  },
  {
    type: "USERNAME",
    regex: /\b(?:user(?:name)?|login)[:\s]+([a-zA-Z0-9_-]{3,20})\b/gi,
    priority: 85,
    placeholder: "[USERNAME_{n}]",
    description: "Username",
    severity: "medium",
    validator: (value: string, context: string) => {
      const at = context.indexOf(value);
      if (at >= 0 && context[at + value.length] === "'") {
        return false;
      }

      if (
        /^(?:form|screen|page|endpoint|ideas|post|get|put|patch|delete|password|field|fields|button|link)$/i.test(
          value,
        )
      ) {
        return false;
      }

      return true;
    },
  },
  {
    type: "DATE_OF_BIRTH",
    regex:
      /\b(?:DOB|date of birth|birth ?date)[:\s-]*((?:\d{1,2}[/\-.]\d{1,2}[/\-.]\d{2,4})|(?:\d{1,2}\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{2,4}))\b/gi,
    priority: 95,
    placeholder: "[DOB_{n}]",
    description: "Date of birth",
    severity: "high",
    validator: (value: string, context: string) => {
      // Must have DOB/birth context
      const dobContext = /dob|date\s+of\s+birth|birth\s+date|birth/i;
      if (!dobContext.test(context)) {
        return false;
      }

      // Parse the date and validate it makes sense
      const dateStr = value.replace(/[\s]/g, ""); // Normalize spaces

      // Check if it's a valid date format
      const datePattern = /^(\d{1,2})[/-](\d{1,2})[/-](\d{2,4})$/;
      const monthNames = {
        jan: 1,
        feb: 2,
        mar: 3,
        apr: 4,
        may: 5,
        jun: 6,
        jul: 7,
        aug: 8,
        sep: 9,
        oct: 10,
        nov: 11,
        dec: 12,
        january: 1,
        february: 2,
        march: 3,
        april: 4,
        june: 6,
        july: 7,
        august: 8,
        september: 9,
        october: 10,
        november: 11,
        december: 12,
      };

      let month: number, day: number, year: number;

      if (datePattern.test(dateStr)) {
        const match = dateStr.match(datePattern)!;
        month = parseInt(match[1]);
        day = parseInt(match[2]);
        year = parseInt(match[3]);

        // Adjust for MM/DD/YYYY vs DD/MM/YYYY ambiguity
        // If month > 12, swap with day
        if (month > 12 && day <= 12) {
          [month, day] = [day, month];
        }
      } else {
        // Try to parse text format
        const textPattern =
          /(\d{1,2})\s+(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec|January|February|March|April|May|June|July|August|September|October|November|December)\s+(\d{2,4})/i;
        const match = dateStr.match(textPattern);
        if (match) {
          day = parseInt(match[1]);
          month = monthNames[match[2].toLowerCase() as keyof typeof monthNames];
          year = parseInt(match[3]);
        } else {
          return false; // Invalid format
        }
      }

      // Validate date ranges
      if (month < 1 || month > 12) return false;
      if (day < 1 || day > 31) return false;

      // Validate year (reasonable birth year range)
      const currentYear = new Date().getFullYear();
      if (year < 1900 || year > currentYear) return false;

      // Validate day for specific months
      const daysInMonth = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
      if (
        month === 2 &&
        year % 4 === 0 &&
        (year % 100 !== 0 || year % 400 === 0)
      ) {
        daysInMonth[1] = 29; // Leap year
      }
      if (day > daysInMonth[month - 1]) return false;

      // Reject future dates
      const inputDate = new Date(
        year < 100 ? 2000 + year : year,
        month - 1,
        day,
      );
      if (inputDate > new Date()) return false;

      // Reject test/example keywords
      const rejectKeywords = /example|test|sample|demo|fake|placeholder/i;
      if (rejectKeywords.test(context)) {
        return false;
      }

      return true;
    },
  },
  {
    type: "DATE",
    regex:
      /\b((?:\d{1,2}[/\-.]\d{1,2}[/\-.]\d{2,4})|(?:\d{1,2}\s+(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|Jun(?:e)?|Jul(?:y)?|Aug(?:ust)?|Sep(?:tember)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)\s+\d{2,4}))\b/gi,
    priority: 60,
    placeholder: "[DATE_{n}]",
    description: "Date (standalone, without DOB context)",
    severity: "medium",
    validator: (value: string, context: string) => {
      // Avoid matching years, version numbers, or other numeric patterns
      const yearPattern = /^(19|20)\d{2}$/;
      if (yearPattern.test(value.replace(/[/\-.\s]/g, ""))) return false;

      // Avoid matching in version/software context
      const versionContext = /\b(version|v\d+|release|build|update)\s*[:\s]*/i;
      if (versionContext.test(context)) return false;

      if (/\b(firmware|assemblyversion)\b/i.test(context)) {
        return false;
      }

      const at = context.indexOf(value);
      if (at > 0 && context[at - 1] === "@") {
        return false;
      }

      // HTTP dates look like "Thu, 02 Jul 2026".
      if (
        at > 0 &&
        /(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun),\s*$/i.test(context.slice(0, at))
      ) {
        return false;
      }

      const parts = value.split(/[/\-.]/);
      if (parts.length === 3 && parts.every((part) => /^\d+$/.test(part))) {
        const first = Number(parts[0]);
        const second = Number(parts[1]);
        const dayMonth =
          first >= 1 && first <= 31 && second >= 1 && second <= 12;
        const monthDay =
          first >= 1 && first <= 12 && second >= 1 && second <= 31;
        if (!dayMonth && !monthDay) {
          return false;
        }
      }

      return true;
    },
  },
];
