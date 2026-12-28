#!/usr/bin/env bun
/**
 * Build docs/pattern-research/coverage-register.md from the runtime pattern
 * registry, pattern source files, test mentions and the research metadata
 * overlay.
 *
 * Usage (from the repository root):
 *   bun run scripts/build-pattern-coverage-register.ts
 *
 * New patterns in `allPatterns` appear in the register automatically as
 * `unreviewed`. The script exits non-zero when the metadata overlay names a
 * pattern type that no longer exists or a reviewed entry lacks reference,
 * validation or lastReviewed.
 */

import fs from "node:fs";
import path from "node:path";
import { Glob } from "bun";
import { allPatterns } from "../packages/core/src/patterns/index";
import type { PIIPattern } from "../packages/core/src/types";

interface PatternResearchMetadata {
  country?: string;
  region?: string;
  family?: string;
  reference?: string;
  validation?: string;
  knownLimitations?: string;
  researchStatus?: string;
  lastReviewed?: string;
  proposedImprovements?: string;
  issuesPrs?: string;
}

interface MetadataFile {
  patterns: Record<string, PatternResearchMetadata>;
}

interface InventoryRow {
  type: string;
  pattern: PIIPattern;
  files: string[];
  testFiles: string[];
  metadata: PatternResearchMetadata;
  country: string;
  region: string;
  group: string;
  family: string;
}

const ROOT = process.cwd();
const METADATA_REL = "docs/pattern-research/coverage-metadata.json";
const OUTPUT_REL = "docs/pattern-research/coverage-register.md";

const COUNTRY_NAMES: Record<string, string> = {
  AE: "United Arab Emirates",
  AR: "Argentina",
  AU: "Australia",
  BG: "Bulgaria",
  BH: "Bahrain",
  BR: "Brazil",
  CA: "Canada",
  CL: "Chile",
  CO: "Colombia",
  CZ: "Czechia",
  DE: "Germany",
  EC: "Ecuador",
  EG: "Egypt",
  ES: "Spain",
  FJ: "Fiji",
  FR: "France",
  GH: "Ghana",
  HU: "Hungary",
  ID: "Indonesia",
  IL: "Israel",
  IN: "India",
  IT: "Italy",
  JO: "Jordan",
  JP: "Japan",
  KE: "Kenya",
  KG: "Kyrgyzstan",
  KR: "South Korea",
  KW: "Kuwait",
  KZ: "Kazakhstan",
  LB: "Lebanon",
  MA: "Morocco",
  MM: "Myanmar",
  MX: "Mexico",
  MY: "Malaysia",
  NG: "Nigeria",
  NL: "Netherlands",
  NZ: "New Zealand",
  OM: "Oman",
  PE: "Peru",
  PG: "Papua New Guinea",
  PH: "Philippines",
  PL: "Poland",
  QA: "Qatar",
  RO: "Romania",
  RS: "Serbia",
  RU: "Russia",
  SA: "Saudi Arabia",
  SG: "Singapore",
  TH: "Thailand",
  TJ: "Tajikistan",
  TM: "Turkmenistan",
  TO: "Tonga",
  TR: "Türkiye",
  UA: "Ukraine",
  UY: "Uruguay",
  UZ: "Uzbekistan",
  VE: "Venezuela",
  VN: "Vietnam",
  WS: "Samoa",
  ZA: "South Africa",
};

const COUNTRY_HINTS: ReadonlyArray<readonly [string, string, string]> = [
  ["AUSTRALIAN", "AU", "Oceania & Pacific"],
  ["GERMAN", "DE", "Europe"],
  ["FRENCH", "FR", "Europe"],
  ["SPANISH", "ES", "Europe"],
  ["ITALIAN", "IT", "Europe"],
  ["DUTCH", "NL", "Europe"],
  ["POLISH", "PL", "Europe"],
  ["INDIAN", "IN", "South Asia"],
  ["SINGAPORE", "SG", "Southeast Asia"],
  ["JAPANESE", "JP", "East Asia"],
  ["SOUTH_KOREAN", "KR", "East Asia"],
  ["CANADIAN", "CA", "North America"],
  ["BRAZILIAN", "BR", "Latin America"],
  ["MEXICAN", "MX", "Latin America"],
  ["UAE", "AE", "Middle East"],
  ["SAUDI", "SA", "Middle East"],
  ["ISRAEL", "IL", "Middle East"],
  ["TURKEY", "TR", "Middle East"],
  ["QATAR", "QA", "Middle East"],
  ["KUWAIT", "KW", "Middle East"],
  ["BAHRAIN", "BH", "Middle East"],
  ["OMAN", "OM", "Middle East"],
  ["JORDAN", "JO", "Middle East"],
  ["LEBANON", "LB", "Middle East"],
  ["SOUTH_AFRICA", "ZA", "Africa"],
  ["NIGERIA", "NG", "Africa"],
  ["KENYA", "KE", "Africa"],
  ["EGYPT", "EG", "Africa"],
  ["GHANA", "GH", "Africa"],
  ["MOROCCO", "MA", "Africa"],
  ["ARGENTINA", "AR", "Latin America"],
  ["CHILE", "CL", "Latin America"],
  ["COLOMBIA", "CO", "Latin America"],
  ["PERU", "PE", "Latin America"],
  ["VENEZUELA", "VE", "Latin America"],
  ["ECUADOR", "EC", "Latin America"],
  ["URUGUAY", "UY", "Latin America"],
  ["RUSSIAN", "RU", "Eastern Europe"],
  ["UKRAINIAN", "UA", "Eastern Europe"],
  ["CZECH", "CZ", "Eastern Europe"],
  ["ROMANIAN", "RO", "Eastern Europe"],
  ["HUNGARIAN", "HU", "Eastern Europe"],
  ["BULGARIAN", "BG", "Eastern Europe"],
  ["SERBIAN", "RS", "Eastern Europe"],
  ["NEW_ZEALAND", "NZ", "Oceania & Pacific"],
  ["FIJI", "FJ", "Oceania & Pacific"],
  ["PNG", "PG", "Oceania & Pacific"],
  ["SAMOA", "WS", "Oceania & Pacific"],
  ["TONGA", "TO", "Oceania & Pacific"],
  ["INDONESIA", "ID", "Southeast Asia"],
  ["THAILAND", "TH", "Southeast Asia"],
  ["MALAYSIA", "MY", "Southeast Asia"],
  ["PHILIPPINES", "PH", "Southeast Asia"],
  ["VIETNAM", "VN", "Southeast Asia"],
  ["MYANMAR", "MM", "Southeast Asia"],
  ["KAZAKHSTAN", "KZ", "Central Asia"],
  ["UZBEKISTAN", "UZ", "Central Asia"],
  ["KYRGYZSTAN", "KG", "Central Asia"],
  ["TAJIKISTAN", "TJ", "Central Asia"],
  ["TURKMENISTAN", "TM", "Central Asia"],
];

const REGION_BY_FILE: Record<string, string> = {
  "packages/core/src/patterns/international/africa.ts": "Africa",
  "packages/core/src/patterns/international/central-asia.ts": "Central Asia",
  "packages/core/src/patterns/international/eastern-europe.ts":
    "Eastern Europe",
  "packages/core/src/patterns/international/latin-america.ts": "Latin America",
  "packages/core/src/patterns/international/middle-east.ts": "Middle East",
  "packages/core/src/patterns/international/oceania.ts": "Oceania & Pacific",
  "packages/core/src/patterns/international/southeast-asia.ts":
    "Southeast Asia",
};

const FAMILY_RULES: ReadonlyArray<readonly [RegExp, string]> = [
  [/EMAIL/, "email"],
  [/PHONE/, "phone"],
  [/(?:^|_)DATE(?:_|$)/, "date"],
  [/POSTCODE|ZIP_CODE|ADDRESS_STREET|ADDRESS_PO_BOX/, "address"],
  [
    /PASSPORT|MRZ|VISA|TRAVEL_DOC|BORDER_CROSSING|IMMIGRATION/,
    "travel-document",
  ],
  [/DRIVING_LICENSE|DRIVER_LICENSE|DRIVERS_LICENSE/, "driving-licence"],
  [
    /BITCOIN|ETHEREUM|SOLANA|POLKADOT|AVALANCHE|COSMOS|ALGORAND|TEZOS|POLYGON|BINANCE|NEAR_|NANO_|CRYPTO|WALLET/,
    "crypto-wallet",
  ],
  [
    /AADHAAR|AADHAR|EMIRATES_ID|NATIONAL_ID|CIVIL_ID|KIMLIK|CPR|RRN|PESEL|BSN|NRIC|MY_NUMBER|SOCIAL_SECURITY|SOCIAL_INSURANCE|SIN_CA|CURP|RODNE|PERSONAL_NUMBER|CNP\b|EGN|JMBG|SOUTH_AFRICA_ID|ISRAEL_ID|TURKEY_ID|NATIONAL_INSURANCE|CANADIAN_SIN|FISCAL_CODE|GHANA_CARD|KYRGYZSTAN_PIN|PERSONAL_ID|(?:^|_)(?:DNI|IIN|NIN|SNILS|CEDULA|NIK|MYKAD|UMID|CCCD|NRC|SSN)(?:_|$)/,
    "national-id",
  ],
  [
    /(?:^|_)(?:TAX|VAT|ITIN|UTR|TIN|EIN|ABN|TFN|NPWP|STIR|INN|IRD|CUIT|CUIL|RUT|RUC|NIT|RFC|CNPJ|RIF|GST|PAN)(?:_|$)|KRA_PIN/,
    "tax-id",
  ],
  [
    /IBAN|SORT_CODE|ROUTING|BANK_ACCOUNT|BSB|IFSC|CLABE|SWIFT|BIC|ACCOUNT_NUMBER|(?:^|_)BVN(?:_|$)/,
    "banking",
  ],
  [/CREDIT_CARD|CARD_NUMBER|CVV|CARD_EXPIRY|CARD_TRACK/, "payment-card"],
  [/(?:^|_)(?:ISIN|CUSIP|SEDOL|LEI)(?:_|$)/, "financial-instrument"],
  [/IPV4|IPV6|MAC_ADDRESS|URL_|DEVICE_UUID|IOT_SERIAL/, "network"],
  [/LICENSE_PLATE/, "vehicle-registration"],
  [/\bVIN\b/, "vehicle-identifier"],
  [
    /NHS|MEDICARE|HEALTH|MEDICAL|PATIENT|DRUG|ICD10|CPT_CODE|NPI|DEA_NUMBER|BLOOD|ALLERG|BIOBANK|\bDNA\b|GENETIC/,
    "health",
  ],
  [/AIRCRAFT|AIRLINE|AIRPORT|IATA|ICAO|FLIGHT|PNR|FREQUENT_FLYER/, "aviation"],
  [
    /TRACKING|WAYBILL|SHIPMENT|CONTAINER|BILL_OF_LADING|IMO_NUMBER|VESSEL/,
    "logistics-maritime",
  ],
  [/STUDENT|ALUMNI|FACULTY|COURSE|ENROLLMENT|DEGREE|GRADUATION/, "education"],
  [/EMPLOYEE|STAFF|PAYROLL|BENEFIT/, "employment"],
  [/_ID$|_NUMBER$|_REF$|_REFERENCE$|_CODE$/, "identifier"],
];

function loadMetadata(): MetadataFile {
  if (!fs.existsSync(METADATA_REL)) {
    return { patterns: {} };
  }

  const parsed = JSON.parse(fs.readFileSync(METADATA_REL, "utf8")) as
    | MetadataFile
    | undefined;

  return { patterns: parsed?.patterns ?? {} };
}

async function mapPatternSources(): Promise<Map<string, string[]>> {
  const sources = new Map<string, string[]>();

  for await (const file of new Glob("packages/core/src/patterns/**/*.ts").scan({
    cwd: ROOT,
  })) {
    const normalized = file.replace(/\\/g, "/");

    if (
      normalized.endsWith("/index.ts") ||
      normalized.endsWith("/registry.ts")
    ) {
      continue;
    }

    const text = fs.readFileSync(path.join(ROOT, normalized), "utf8");

    for (const match of text.matchAll(/\btype:\s*["']([A-Z0-9_]+)["']/g)) {
      const type = match[1];
      const files = sources.get(type) ?? [];

      if (!files.includes(normalized)) {
        files.push(normalized);
      }

      sources.set(type, files);
    }
  }

  return sources;
}

async function mapTestMentions(
  types: ReadonlySet<string>,
): Promise<Map<string, string[]>> {
  const mentions = new Map<string, string[]>();

  for await (const file of new Glob("packages/*/tests/**/*.ts*").scan({
    cwd: ROOT,
  })) {
    const normalized = file.replace(/\\/g, "/");

    if (!/\.(test|spec)\.(ts|tsx)$/.test(normalized)) {
      continue;
    }

    const text = fs.readFileSync(path.join(ROOT, normalized), "utf8");
    const words = new Set(text.match(/\b[A-Z][A-Z0-9_]{2,}\b/g) ?? []);

    for (const type of types) {
      if (words.has(type)) {
        const files = mentions.get(type) ?? [];
        files.push(normalized);
        mentions.set(type, files);
      }
    }
  }

  return mentions;
}

function countryHintFor(
  type: string,
): { code: string; region: string } | undefined {
  for (const [prefix, code, region] of COUNTRY_HINTS) {
    if (type === prefix || type.startsWith(`${prefix}_`)) {
      return { code, region };
    }
  }

  return undefined;
}

function inferFamily(type: string): string {
  for (const [pattern, family] of FAMILY_RULES) {
    if (pattern.test(type)) {
      return family;
    }
  }

  return "other";
}

function deriveLocation(
  type: string,
  files: string[],
): { country: string; region: string; group: string } {
  const hint = countryHintFor(type);
  const primary = files[0] ?? "";
  const base = path.basename(primary, ".ts");

  if (primary.includes("/international/")) {
    const region = REGION_BY_FILE[primary] ?? hint?.region ?? "International";
    return { country: hint?.code ?? "", region, group: region };
  }

  if (primary.endsWith("/patterns/international.ts")) {
    const region = hint?.region ?? "International";
    return { country: hint?.code ?? "", region, group: region };
  }

  if (primary.includes("/industries/")) {
    return { country: "", region: "Global", group: `Global · ${base}` };
  }

  return { country: "", region: "Global", group: "Global · core" };
}

function formatCountry(code: string): string {
  const name = COUNTRY_NAMES[code];
  return name ? `${code} (${name})` : code;
}

function cell(value: string | undefined, fallback = "—"): string {
  const text = (value ?? "").trim();

  if (!text) {
    return fallback;
  }

  return text
    .replace(/\\/g, "\\\\")
    .replace(/\|/g, "\\|")
    .replace(/\r?\n/g, "<br>");
}

function groupRank(group: string): [number, string] {
  if (group === "Global · core") {
    return [0, group];
  }

  if (group.startsWith("Global · ")) {
    return [1, group];
  }

  return [2, group];
}

function buildRows(
  metadata: MetadataFile,
  sources: Map<string, string[]>,
  tests: Map<string, string[]>,
): InventoryRow[] {
  const patternsByType = new Map<string, PIIPattern>();

  for (const pattern of allPatterns) {
    if (!patternsByType.has(pattern.type)) {
      patternsByType.set(pattern.type, pattern);
    }
  }

  return [...patternsByType.values()]
    .map((pattern) => {
      const files = sources.get(pattern.type) ?? [];
      const overlay = metadata.patterns[pattern.type] ?? {};
      const inferred = deriveLocation(pattern.type, files);
      const region = overlay.region ?? inferred.region;

      return {
        type: pattern.type,
        pattern,
        files,
        testFiles: tests.get(pattern.type) ?? [],
        metadata: overlay,
        country: overlay.country ?? inferred.country,
        region,
        // Metadata region controls the section heading; keep the inferred
        // Global subgroup when the pattern is global.
        group: region === "Global" ? inferred.group : region,
        family: overlay.family ?? inferFamily(pattern.type),
      };
    })
    .sort((a, b) => a.type.localeCompare(b.type));
}

function renderRegister(rows: InventoryRow[], metadata: MetadataFile): string {
  const lines: string[] = [];
  const definitionCounts = new Map<string, number>();

  for (const pattern of allPatterns) {
    definitionCounts.set(
      pattern.type,
      (definitionCounts.get(pattern.type) ?? 0) + 1,
    );
  }

  const duplicateTypes = [...definitionCounts.entries()]
    .filter(([, count]) => count > 1)
    .sort(([a], [b]) => a.localeCompare(b));
  const reviewed = rows.filter(
    (row) => row.metadata.researchStatus === "reviewed",
  ).length;
  const namedInTests = rows.filter((row) => row.testFiles.length > 0).length;
  const withValidator = allPatterns.filter(
    (pattern) => pattern.validator,
  ).length;

  lines.push("# Pattern Coverage Register", "");
  lines.push(
    "<!-- Generated by scripts/build-pattern-coverage-register.ts. Do not edit by hand. Edit docs/pattern-research/coverage-metadata.json and regenerate. -->",
  );
  lines.push("");
  lines.push(
    'Inventory of every runtime pattern in `allPatterns` for GitHub issue #75 ("Help wanted: Improve and expand PII pattern coverage"). The register is the persistent record for the OpenRedaction Pattern Research & Coverage Manager.',
  );
  lines.push("");
  lines.push("## Summary", "");
  lines.push(
    `- Pattern definitions in \`allPatterns\`: **${allPatterns.length}**`,
  );
  lines.push(`- Unique pattern identifiers: **${rows.length}**`);
  lines.push(`- Definitions with a validator: **${withValidator}**`);
  lines.push(
    `- Reviewed against authoritative sources: **${reviewed}** (unreviewed: **${rows.length - reviewed}**)`,
  );
  lines.push(
    `- Named in at least one test file: **${namedInTests}** of ${rows.length}`,
  );
  lines.push(
    `- Metadata overlay entries: **${Object.keys(metadata.patterns).length}**`,
  );
  lines.push("");
  lines.push("### Column notes", "");
  lines.push(
    "- **Status**: `reviewed` means researched against authoritative sources and recorded in the metadata overlay. `unreviewed` means auto-listed only. Other values (`in-progress`, `blocked`) may be used in the overlay.",
  );
  lines.push(
    "- **Country / region** and **family**: taken from the metadata overlay when present; otherwise inferred from the pattern type and source file. Group headings follow the metadata region. Reviewed entries must provide reference, validation and lastReviewed.",
  );
  lines.push(
    "- **Implementation**: pattern source files and whether a validator exists. See the source for the regex; this register does not duplicate regex text.",
  );
  lines.push(
    "- **Existing tests**: heuristic name scan for the pattern identifier in test files. It is not a measure of assertion depth.",
  );
  lines.push(
    "- **Authoritative reference / validation / limitations / improvements / issues**: filled only from researched metadata. `—` means not yet researched.",
  );
  lines.push("");

  if (duplicateTypes.length > 0) {
    lines.push("### Duplicate pattern identifiers", "");
    lines.push(
      "These identifiers are defined more than once. `allPatterns` keeps every definition, so pattern ordering and overlap handling decide which definition runs first. Tracked in `docs/pattern-research/missing-identifiers.md`.",
    );
    lines.push("");
    lines.push("| Pattern | Definitions | Source files |");
    lines.push("| --- | --- | --- |");

    for (const [type, count] of duplicateTypes) {
      const files = rows.find((row) => row.type === type)?.files ?? [];
      lines.push(
        `| ${type} | ${count} | ${files.map((file) => `\`${file}\``).join(", ")} |`,
      );
    }

    lines.push("");
  }

  lines.push("## Coverage inventory", "");
  lines.push(
    "Grouped by source area or region. Reviewed patterns carry researched fields; unreviewed patterns are listed automatically so new patterns enter the register without manual bookkeeping.",
  );
  lines.push("");

  const groups = new Map<string, InventoryRow[]>();

  for (const row of rows) {
    const groupRows = groups.get(row.group) ?? [];
    groupRows.push(row);
    groups.set(row.group, groupRows);
  }

  const orderedGroups = [...groups.entries()].sort(([a], [b]) => {
    const [rankA, nameA] = groupRank(a);
    const [rankB, nameB] = groupRank(b);
    return rankA - rankB || nameA.localeCompare(nameB);
  });

  for (const [group, groupRows] of orderedGroups) {
    lines.push(`### ${group}`, "");
    lines.push(
      "| Pattern | Country / region | Family | Implementation | Authoritative reference | Validation / checksum | Existing tests | Known limitations | Status | Last reviewed | Proposed improvements | Issues / PRs |",
    );
    lines.push(
      "| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |",
    );

    for (const row of groupRows) {
      const location = row.country
        ? `${formatCountry(row.country)} · ${row.region}`
        : row.region;
      const implementation = row.files.length
        ? `${row.files.map((file) => `\`${file}\``).join(", ")}; ${
            row.pattern.validator ? "regex + validator" : "regex only"
          }`
        : "source not found";
      const testCoverage =
        row.testFiles.length > 0
          ? `Named in ${row.testFiles.length} test file${
              row.testFiles.length === 1 ? "" : "s"
            }`
          : "None found by name";

      lines.push(
        `| ${row.type} | ${cell(location)} | ${cell(row.family)} | ${cell(implementation)} | ${cell(row.metadata.reference)} | ${cell(row.metadata.validation)} | ${cell(testCoverage)} | ${cell(row.metadata.knownLimitations)} | ${cell(row.metadata.researchStatus, "unreviewed")} | ${cell(row.metadata.lastReviewed)} | ${cell(row.metadata.proposedImprovements)} | ${cell(row.metadata.issuesPrs)} |`,
      );
    }

    lines.push("");
  }

  return `${lines.join("\n").trimEnd()}\n`;
}

async function main(): Promise<void> {
  const metadata = loadMetadata();
  const sources = await mapPatternSources();
  const allTypes = new Set(allPatterns.map((pattern) => pattern.type));
  const unknownMetadata = Object.keys(metadata.patterns).filter(
    (type) => !allTypes.has(type),
  );
  const metadataErrors: string[] = [];

  for (const [type, entry] of Object.entries(metadata.patterns)) {
    if (entry.researchStatus !== "reviewed") {
      continue;
    }

    for (const field of ["reference", "validation", "lastReviewed"] as const) {
      if (!entry[field]?.trim()) {
        metadataErrors.push(`${type}: reviewed entry is missing ${field}`);
      }
    }

    if (entry.lastReviewed && !/^\d{4}-\d{2}-\d{2}$/.test(entry.lastReviewed)) {
      metadataErrors.push(`${type}: lastReviewed must use YYYY-MM-DD`);
    }
  }

  if (unknownMetadata.length > 0 || metadataErrors.length > 0) {
    if (unknownMetadata.length > 0) {
      console.error(
        `Metadata overlay references unknown pattern types: ${unknownMetadata.join(", ")}`,
      );
    }
    for (const error of metadataErrors) {
      console.error(error);
    }
    process.exitCode = 1;
    return;
  }

  const tests = await mapTestMentions(allTypes);
  const rows = buildRows(metadata, sources, tests);
  const markdown = renderRegister(rows, metadata);

  fs.mkdirSync(path.dirname(OUTPUT_REL), { recursive: true });
  fs.writeFileSync(OUTPUT_REL, markdown);

  const reviewed = rows.filter(
    (row) => row.metadata.researchStatus === "reviewed",
  ).length;

  console.log(
    `Wrote ${OUTPUT_REL}: ${rows.length} unique patterns (${reviewed} reviewed).`,
  );
}

await main();
