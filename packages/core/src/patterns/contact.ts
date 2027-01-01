/**
 * Contact information patterns (phones, addresses, etc.)
 */

import type { PIIPattern } from "../types";

function isLabeledIdentifier(value: string, context: string): boolean {
  if (/\b(call|phone|tel|telephone|mobile|cell|fax|dial)\b/i.test(context)) {
    return false;
  }

  if (
    /\b(order|tracking|invoice|isbn|pedido|commande|facture|bestellnummer|bestellung|sendungsnummer|rechnungsnummer|encomenda|seguimiento|suivi|roblox)\b|注文|发票/i.test(
      context,
    )
  ) {
    return true;
  }

  if (/^\d{5}-\d{4}$/.test(value) && /\bzip\b/i.test(context)) {
    return true;
  }

  if (/^\d{5,}\.\d{1,3}$/.test(value)) {
    return true;
  }

  if (/^\d{1,3}(?:[ .]\d{3}){2}$/.test(value)) {
    return true;
  }

  if (/^(?:19|20)\d{2}-\d{6,}$/.test(value)) {
    return true;
  }

  const at = context.indexOf(value);
  if (at > 0 && context[at - 1] === "-") {
    return true;
  }
  if (at >= 0 && /^-\d/.test(context.slice(at + value.length))) {
    return true;
  }

  if (
    /^\d{10}$/.test(value) &&
    at >= 0 &&
    /["']?(?:exp|iat|nbf|auth_time)["']?\s*[:=]?\s*$/.test(context.slice(0, at))
  ) {
    return true;
  }

  return false;
}

// True when the value is an order or case number instead of a ZIP code.
// Every copy has to follow a label, so "Order #12345, ZIP 12345" keeps its ZIP.
function isOrderOrCaseNumber(value: string, context: string): boolean {
  const textBeforeEachCopy = context.split(value).slice(0, -1);
  return (
    textBeforeEachCopy.length > 0 &&
    textBeforeEachCopy.every(endsWithNumberLabel)
  );
}

// "case" or "Booking:" alone isn't enough, because a real ZIP can follow those.
function endsWithNumberLabel(textBefore: string): boolean {
  const text = textBefore.trimEnd();

  // "order #"
  const withSymbol = /\b(?:order|case|ticket|invoice|booking|claim|CPT)\s*#$/i;

  // "order number:", "case number is", "CPT code"
  const withWord =
    /\b(?:order|case|ticket|invoice|booking|claim|CPT)\s*(?:number|no\.?|code|id)(?:\s+is)?\s*[:#]?$/i;

  return withSymbol.test(text) || withWord.test(text);
}

// True when the whole match is an everyday phrase that only looks like a street.
// A longer match stays, because "6 we drive to 123 Main Street" has a real one in it.
function isEverydayPhrase(value: string): boolean {
  // "500 GB drive"
  const isStorageSize = /^\d+\s+[KMGTP]i?B\s+drive$/i.test(value);

  // "6 we drive", "3 with Dr"
  const isSentence = /^\d+\s+(?:we|you|they|with)\s+(?:drive|dr)\.?$/i.test(
    value,
  );

  return isStorageSize || isSentence;
}

export const contactPatterns: PIIPattern[] = [
  {
    type: "PHONE_UK_MOBILE",
    regex:
      /\b(?:\+?44[\s\u00A0.-]?7\d{3}|0?7\d{3})[\s\u00A0.-]?\d{3}[\s\u00A0.-]?\d{3}\b/g,
    priority: 90,
    placeholder: "[PHONE_UK_MOBILE_{n}]",
    description: "UK mobile phone",
    severity: "medium",
    validator: (value: string, context: string) => {
      // Normalize separators
      const cleaned = value.replace(/[\s\u00A0().-]/g, "");

      // UK mobile: must start with 7 (or +447 or 07)
      const mobilePattern = /^(?:\+?44)?7\d{9}$/;
      if (!mobilePattern.test(cleaned)) {
        return false;
      }

      // Avoid matching version numbers or dates
      const versionContext = /\b(version|v\d+|release|build)\s*[:\s]*/i;
      if (versionContext.test(context)) return false;

      // Avoid matching dates (only if context suggests it's a date)
      const datePattern = /^\d{2}[-/]\d{2}[-/]\d{4}$/;
      if (datePattern.test(value)) {
        const dateKeywords = /date|dob|birth|expir/i;
        if (dateKeywords.test(context)) return false;
      }

      // Reject only if context strongly suggests it's not a phone
      const strongRejectKeywords =
        /example\s+phone|test\s+number|sample\s+phone|demo\s+phone/i;
      if (strongRejectKeywords.test(context)) return false;

      return true;
    },
  },
  {
    type: "PHONE_UK",
    regex:
      /(?<!\w)(?:\+?44[\s\u00A0.-]?(?:0)?\s*)?(?:\(?0?[1-9]\d{1,3}\)?[\s\u00A0.-]?\d{3,4}[\s\u00A0.-]?\d{3,4})(?:\s?(?:ext\.?|x)\s?\d{1,5})?\b/g,
    priority: 85,
    placeholder: "[PHONE_UK_{n}]",
    description: "UK phone number",
    severity: "medium",
    validator: (value: string, context: string) => {
      // Normalize separators
      const cleaned = value
        .replace(/[\s\u00A0().-]/g, "")
        .replace(/ext|x/i, "");

      // UK landline: must start with 0 or +44, then area code (1-4 digits starting with 1-9), then 6-7 digits
      const ukPattern = /^(?:\+?440?|0)[1-9]\d{7,9}$/;
      if (!ukPattern.test(cleaned)) {
        return false;
      }

      // Avoid matching version numbers or dates
      const versionContext = /\b(version|v\d+|release|build)\s*[:\s]*/i;
      if (versionContext.test(context)) return false;

      // Avoid matching dates (only if context suggests it's a date)
      const datePattern = /^\d{2}[-/]\d{2}[-/]\d{4}$/;
      if (datePattern.test(value)) {
        const dateKeywords = /date|dob|birth|expir/i;
        if (dateKeywords.test(context)) return false;
      }

      // Reject only if context strongly suggests it's not a phone
      const strongRejectKeywords =
        /example\s+phone|test\s+number|sample\s+phone|demo\s+phone/i;
      if (strongRejectKeywords.test(context)) return false;

      // Unix timestamps in JWT claims are bare 10-digit values, not phone numbers.
      const at = context.indexOf(value);
      if (
        /^\d{10}$/.test(value) &&
        at >= 0 &&
        /["']?(?:exp|iat|nbf|auth_time)["']?\s*[:=]?\s*$/.test(
          context.slice(0, at),
        )
      ) {
        return false;
      }

      // UUID segments can look like phone numbers.
      const uuid = context.match(
        /\b[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\b/i,
      );
      if (uuid?.[0].includes(value)) {
        return false;
      }

      // Dotted version fragments, including Windows builds and firmware quads.
      if (
        value.includes(".") &&
        /\b(firmware|windows|assemblyversion|version|build)\b/i.test(context)
      ) {
        return false;
      }

      if (isLabeledIdentifier(value, context)) {
        return false;
      }

      return true;
    },
  },
  {
    type: "PHONE_US",
    regex:
      /(?<!\w)(?:\+1[\s\u00A0.-]?)?(?:\(\d{3}\)|\d{3})[\s\u00A0.-]?\d{3}[\s\u00A0.-]?\d{4}(?:\s?(?:ext\.?|x)\s?\d{1,6})?\b/g,
    priority: 85,
    placeholder: "[PHONE_US_{n}]",
    description: "US phone number",
    severity: "medium",
    validator: (value: string, context: string) => {
      // Normalize separators
      const cleaned = value
        .replace(/[\s\u00A0().-]/g, "")
        .replace(/ext|x/i, "");

      // US phone: must be 10 digits (with optional +1 prefix)
      const usPattern = /^(?:\+?1)?\d{10}$/;
      if (!usPattern.test(cleaned)) {
        return false;
      }

      // Avoid matching version numbers or dates
      const versionContext = /\b(version|v\d+|release|build)\s*[:\s]*/i;
      if (versionContext.test(context)) return false;

      // Avoid matching dates (only if context suggests it's a date)
      const datePattern = /^\d{2}[-/]\d{2}[-/]\d{4}$/;
      if (datePattern.test(value)) {
        const dateKeywords = /date|dob|birth|expir/i;
        if (dateKeywords.test(context)) return false;
      }

      // Reject only if context strongly suggests it's not a phone
      const strongRejectKeywords =
        /example\s+phone|test\s+number|sample\s+phone|demo\s+phone/i;
      if (strongRejectKeywords.test(context)) return false;

      // Unix timestamps in JWT claims are bare 10-digit values, not phone numbers.
      const at = context.indexOf(value);
      if (
        /^\d{10}$/.test(value) &&
        at >= 0 &&
        /["']?(?:exp|iat|nbf|auth_time)["']?\s*[:=]?\s*$/.test(
          context.slice(0, at),
        )
      ) {
        return false;
      }

      if (isLabeledIdentifier(value, context)) {
        return false;
      }

      // Validate area code (first 3 digits cannot be 000, 111)
      const areaCode = cleaned.replace(/^\+?1?/, "").substring(0, 3);
      if (areaCode === "000" || areaCode === "111") {
        return false;
      }
      // 555 is reserved for fictional use, but allow it unless context explicitly says it's an example
      if (areaCode === "555") {
        const contextLower = context.toLowerCase();
        if (
          /example\s+phone|test\s+number|fictional\s+number|demo\s+phone/i.test(
            contextLower,
          )
        ) {
          return false;
        }
      }

      return true;
    },
  },
  {
    type: "PHONE_INTERNATIONAL",
    regex:
      /\b\+(?:\d[\s\u00A0.\-()]?){6,14}\d(?:\s?(?:ext\.?|x)\s?\d{1,6})?\b/g,
    priority: 80,
    placeholder: "[PHONE_{n}]",
    description: "International phone number",
    severity: "medium",
    validator: (value: string, context: string) => {
      // Normalize separators
      const cleaned = value
        .replace(/[\s\u00A0().-]/g, "")
        .replace(/ext|x/i, "");

      // International: must start with + and have 7-15 digits total
      if (!cleaned.startsWith("+")) return false;

      const digitsOnly = cleaned.substring(1); // Remove +
      if (digitsOnly.length < 7 || digitsOnly.length > 15) {
        return false;
      }

      // Must be all digits after +
      if (!/^\d+$/.test(digitsOnly)) return false;

      // Avoid matching version numbers or dates
      const versionContext = /\b(version|v\d+|release|build)\s*[:\s]*/i;
      if (versionContext.test(context)) return false;

      // Avoid matching dates (only if context suggests it's a date)
      const datePattern = /^\d{2}[-/]\d{2}[-/]\d{4}$/;
      if (datePattern.test(value)) {
        const dateKeywords = /date|dob|birth|expir/i;
        if (dateKeywords.test(context)) return false;
      }

      // Reject only if context strongly suggests it's not a phone
      const strongRejectKeywords =
        /example\s+phone|test\s+number|sample\s+phone|demo\s+phone/i;
      if (strongRejectKeywords.test(context)) return false;

      // Exclude if it looks like a US/UK number that should be handled by specific patterns
      // US: +1 followed by 10 digits
      if (/^\+1\d{10}$/.test(cleaned)) {
        // Let PHONE_US handle it
        return false;
      }
      // UK: +44 followed by 10-11 digits
      if (/^\+44\d{10,11}$/.test(cleaned)) {
        // Let PHONE_UK or PHONE_UK_MOBILE handle it
        return false;
      }

      return true;
    },
  },
  {
    type: "POSTCODE_UK",
    regex: /\b([A-Z]{1,2}\d{1,2}[A-Z]?[\s\u00A0.-]?\d[A-Z]{2})\b/g,
    priority: 75,
    placeholder: "[POSTCODE_{n}]",
    description: "UK postcode",
    severity: "low",
    validator: (value: string, _context: string) => {
      // Normalize separators for validation
      const cleaned = value.replace(/[\s\u00A0.-]/g, "");

      // UK postcode format: 1-2 letters, 1-2 digits, optional letter, space/dash, digit, 2 letters
      // After normalization: 5-7 characters total
      if (cleaned.length < 5 || cleaned.length > 7) {
        return false;
      }

      // Must match pattern: letters + digits + optional letter + digit + letters
      if (!/^[A-Z]{1,2}\d{1,2}[A-Z]?\d[A-Z]{2}$/i.test(cleaned)) {
        return false;
      }

      return true;
    },
  },
  {
    type: "ZIP_CODE_US",
    regex: /\b(\d{5}(?:[\s\u00A0.-]\d{4})?)\b/g,
    priority: 70,
    placeholder: "[ZIP_{n}]",
    description: "US ZIP code",
    severity: "low",
    validator: (value: string, context: string) => {
      // Normalize separators
      const cleaned = value.replace(/[\s\u00A0.-]/g, "");

      // Must be 5 digits (ZIP) or 9 digits (ZIP+4)
      if (!/^\d{5}$/.test(cleaned) && !/^\d{9}$/.test(cleaned)) {
        return false;
      }

      // Avoid matching phone numbers or other numeric patterns
      const contextLower = context.toLowerCase();
      if (
        /\b(phone|tel|call|contact)\b/i.test(contextLower) &&
        cleaned.length === 9
      ) {
        // 9 digits could be phone number without area code
        return false;
      }

      // Assembly versions end in a 5-digit component, e.g. 1.88.1238.79945.
      const at = context.indexOf(value);
      if (
        at > 1 &&
        context[at - 1] === "." &&
        /\d/.test(context[at - 2] ?? "")
      ) {
        return false;
      }

      if (
        at > 1 &&
        context[at - 1] === "-" &&
        /[A-Za-z0-9]/.test(context[at - 2] ?? "")
      ) {
        return false;
      }

      const after = at >= 0 ? context.slice(at + value.length) : "";
      if (/^-[0-9A-Za-z]/.test(after) && !/^-\d{4}\b/.test(after)) {
        return false;
      }

      if (/^\s*(?:ms|milliseconds|seconds)\b/i.test(after)) {
        return false;
      }

      if (at >= 0 && /\bbuild\s+$/i.test(context.slice(0, at))) {
        return false;
      }

      if (isOrderOrCaseNumber(value, context)) {
        return false;
      }

      if (
        at >= 0 &&
        /(?:\b(?:train|AVE|flight)\b|ट्रेन)\s*$/i.test(context.slice(0, at))
      ) {
        return false;
      }

      return true;
    },
  },
  {
    type: "ADDRESS_STREET",
    regex:
      /\b\d{1,5}\s+[A-Za-z0-9][A-Za-z0-9'’.-]*(?:\s+[A-Za-z0-9][A-Za-z0-9'’.-]*){0,4}\s+(?:Street|St\.?|Road|Rd\.?|Avenue|Ave\.?|Lane|Ln\.?|Drive|Dr\.?|Court|Ct\.?|Boulevard|Blvd\.?|Way|Terrace|Ter\.?|Place|Pl\.?|Trail|Trl\.?|Parkway|Pkwy\.?|Highway|Hwy\.)(?:\s+(?:Apt|Unit|Suite|Ste)\s*\d+)?\b/gi,
    priority: 70,
    placeholder: "[ADDRESS_{n}]",
    description: "Street address",
    severity: "medium",
    validator: (value: string) => {
      if (/\b(?:star|minutes?|miles?|tickets?)\b/i.test(value)) {
        return false;
      }

      if (isEverydayPhrase(value)) {
        return false;
      }

      const withoutAbbreviations = value.replace(
        /\b(?:St|Rd|Ave|Blvd|Dr|Ln|Ct|Ter|Trl|Pkwy|Hwy)\./gi,
        "",
      );
      if (
        /\.\s/.test(withoutAbbreviations) ||
        /\.\d/.test(withoutAbbreviations)
      ) {
        return false;
      }

      return true;
    },
  },
  {
    type: "ADDRESS_PO_BOX",
    regex: /\b(P\.?O\.?\s?Box\s\d+)\b/gi,
    priority: 75,
    placeholder: "[PO_BOX_{n}]",
    description: "PO Box address",
    severity: "medium",
  },
];
