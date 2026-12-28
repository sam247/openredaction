#!/usr/bin/env node
/**
 * Bounded resource-consumption baseline for @openredaction/core.
 *
 * Every measurement runs in an isolated Node process with a V8 heap limit and
 * a hard kill timeout. The baseline reports relative scaling across input
 * sizes and presets, per-detector cost for African, Middle East, Asia-Pacific
 * and Central Asian patterns, adversarial regex inputs and failure behaviour. A timed-out or failed case
 * is reported and makes the script exit non-zero.
 *
 * Usage (from the repository root):
 *   (cd packages/core && bun run build)
 *   node scripts/resource-baseline.mjs
 */

import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const SCRIPT_PATH = fileURLToPath(import.meta.url);
const HEAP_LIMIT_MB = 256;
const CASE_TIMEOUT_MS = 30_000;
const MAX_SCALING_EXPONENT = 1.3;
const MIB = 1024 * 1024;
const SIZES = [16 * 1024, 64 * 1024, 256 * 1024, MIB];
const PRESETS = ["default", "government", "all"];
const AFRICA_TYPES = [
  "SOUTH_AFRICA_ID",
  "NIGERIA_BVN",
  "NIGERIA_NIN",
  "KENYA_NATIONAL_ID",
  "KENYA_KRA_PIN",
  "EGYPT_NATIONAL_ID",
  "GHANA_CARD",
  "MOROCCO_NATIONAL_ID",
];
const MIDDLE_EAST_TYPES = [
  "UAE_EMIRATES_ID",
  "UAE_VAT_NUMBER",
  "SAUDI_NATIONAL_ID",
  "SAUDI_VAT_NUMBER",
  "ISRAEL_ID",
  "TURKEY_ID",
  "QATAR_ID",
  "KUWAIT_CIVIL_ID",
  "BAHRAIN_CPR",
  "OMAN_CIVIL_ID",
  "JORDAN_NATIONAL_ID",
  "LEBANON_NATIONAL_ID",
];
const ASIA_PACIFIC_TYPES = [
  "AUSTRALIAN_MEDICARE",
  "JAPANESE_MY_NUMBER",
  "JAPANESE_CORPORATE_NUMBER",
  "NEW_ZEALAND_IRD",
  "INDONESIA_NIK",
  "THAILAND_NATIONAL_ID",
  "MALAYSIA_MYKAD",
  "SOUTH_KOREAN_RRN",
];
const CENTRAL_ASIA_TYPES = ["KAZAKHSTAN_IIN"];
const DETECTOR_CANDIDATES = 500;

const RECORD = [
  "Synthetic record",
  "Email: person@acme.invalid",
  "Phone: +44 7700 900123",
  "Card: 4532 0151 1283 0366",
  "IBAN: GB82 WEST 1234 5698 7654 32",
  "SSN: 123-45-6789",
  "South Africa ID: 8001015009087",
  "Egypt national ID: 29903150100135",
  "Kenya national ID: 12345678",
  "Nigeria NIN: 12345678901",
  "Ghana Card: GHA-123456789-0",
  "Morocco CNIE: AB123456",
  "",
].join("\n");

const DETECTOR_FIXTURES = {
  SOUTH_AFRICA_ID: { label: "South Africa ID: ", value: "8001015009087" },
  NIGERIA_BVN: { label: "BVN: ", value: "12345678901" },
  NIGERIA_NIN: { label: "Nigeria NIN: ", value: "12345678901" },
  KENYA_NATIONAL_ID: { label: "Kenya national ID: ", value: "12345678" },
  KENYA_KRA_PIN: { label: "KRA PIN: ", value: "A123456789Z" },
  EGYPT_NATIONAL_ID: {
    label: "Egypt national ID: ",
    value: "29903150100135",
  },
  GHANA_CARD: { label: "Ghana Card: ", value: "GHA-123456789-0" },
  MOROCCO_NATIONAL_ID: { label: "Morocco CNIE: ", value: "AB123456" },
  UAE_EMIRATES_ID: {
    label: "Emirates ID: ",
    value: "784-1990-1234567-6",
  },
  UAE_VAT_NUMBER: { label: "UAE VAT number: ", value: "100000000000003" },
  SAUDI_NATIONAL_ID: { label: "Saudi ID: ", value: "1234567897" },
  SAUDI_VAT_NUMBER: {
    label: "Saudi VAT number: ",
    value: "300000000000003",
  },
  ISRAEL_ID: { label: "Israeli ID: ", value: "123456782" },
  TURKEY_ID: { label: "TC Kimlik No: ", value: "12345678950" },
  QATAR_ID: { label: "QID: ", value: "12345678901" },
  KUWAIT_CIVIL_ID: { label: "Kuwait Civil ID: ", value: "290101112345" },
  BAHRAIN_CPR: { label: "Bahrain CPR: ", value: "850101123" },
  OMAN_CIVIL_ID: { label: "Oman Civil ID: ", value: "12345678" },
  JORDAN_NATIONAL_ID: {
    label: "Jordan national ID: ",
    value: "1234567890",
  },
  LEBANON_NATIONAL_ID: {
    label: "Lebanon national ID: ",
    value: "1234567",
  },
  AUSTRALIAN_MEDICARE: {
    label: "Medicare number: ",
    value: "2123 45670 1",
  },
  JAPANESE_MY_NUMBER: { label: "My Number: ", value: "123456789018" },
  JAPANESE_CORPORATE_NUMBER: {
    label: "Corporate Number: ",
    value: "8700110005901",
  },
  NEW_ZEALAND_IRD: { label: "IRD number: ", value: "49091850" },
  INDONESIA_NIK: { label: "Indonesia NIK: ", value: "3101011505980001" },
  THAILAND_NATIONAL_ID: {
    label: "Thai national ID: ",
    value: "3-1006-02602-43-6",
  },
  MALAYSIA_MYKAD: {
    label: "Malaysia MyKad: ",
    value: "900101-14-5678",
  },
  SOUTH_KOREAN_RRN: { label: "Korean RRN: ", value: "900101-1234567" },
  KAZAKHSTAN_IIN: { label: "IIN: ", value: "991301000014" },
};

const ADVERSARIAL_CASES = [
  {
    name: "long-digit-run-1MiB",
    specKind: "digits",
    length: MIB,
    preset: "government",
  },
  {
    name: "near-miss-ids-2500",
    specKind: "near-miss",
    repeats: 2500,
    preset: "government",
  },
  {
    name: "long-letter-run-1MiB",
    specKind: "letters",
    length: MIB,
    preset: "government",
  },
  {
    name: "middle-east-near-miss-ids-1250",
    specKind: "middle-east-near-miss",
    repeats: 1250,
    preset: "government",
  },
  {
    name: "asia-pacific-near-miss-ids-1000",
    specKind: "asia-pacific-near-miss",
    repeats: 1000,
    preset: "government",
  },
];

function buildDocument(bytes) {
  return RECORD.repeat(Math.ceil(bytes / RECORD.length)).slice(0, bytes);
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const middle = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0
    ? (sorted[middle - 1] + sorted[middle]) / 2
    : sorted[middle];
}

function makeDetector(core, preset) {
  if (preset === "default") {
    return new core.OpenRedaction();
  }
  if (preset === "government") {
    return new core.OpenRedaction({ categories: ["government"] });
  }
  if (preset === "all") {
    const types = [...new Set(core.allPatterns.map((pattern) => pattern.type))];
    return new core.OpenRedaction({ patterns: types });
  }
  throw new Error(`Unknown preset: ${preset}`);
}

async function runScale(core, job) {
  const detector = makeDetector(core, job.preset);
  await detector.detect(RECORD);

  const text = buildDocument(job.bytes);
  const iterations = job.bytes >= MIB ? 2 : 3;
  const times = [];
  let detections = 0;

  for (let i = 0; i < iterations; i++) {
    const started = performance.now();
    const result = await detector.detect(text);
    times.push(performance.now() - started);
    detections = result.detections.length;
  }

  const medianMs = median(times);

  return {
    kind: "scale",
    preset: job.preset,
    bytes: Buffer.byteLength(text, "utf8"),
    iterations,
    medianMs,
    detections,
    peakRssMiB: process.resourceUsage().maxRSS / 1024,
  };
}

async function runDetector(core, job) {
  const fixture = DETECTOR_FIXTURES[job.type];
  if (!fixture) {
    throw new Error(`Unknown detector: ${job.type}`);
  }

  const line = `${fixture.label}${fixture.value}\n`;
  const text = line.repeat(job.candidates);
  const detector = new core.OpenRedaction({ patterns: [job.type] });
  await detector.detect(line);

  const times = [];
  let detections = 0;
  for (let i = 0; i < 3; i++) {
    const started = performance.now();
    const result = await detector.detect(text);
    times.push(performance.now() - started);
    detections = result.detections.length;
  }

  const medianMs = median(times);

  return {
    kind: "detector",
    type: job.type,
    candidates: job.candidates,
    bytes: Buffer.byteLength(text, "utf8"),
    medianMs,
    msPer1k: (medianMs / job.candidates) * 1000,
    detections,
    peakRssMiB: process.resourceUsage().maxRSS / 1024,
  };
}

async function runAdversarial(core, job) {
  let text;
  if (job.specKind === "digits") {
    text = "1234567890".repeat(Math.ceil(job.length / 10)).slice(0, job.length);
  } else if (job.specKind === "letters") {
    text = "a".repeat(job.length);
  } else if (job.specKind === "near-miss") {
    const line =
      "South Africa ID: 9001015000080\nEgypt national ID: 29903050500135\n";
    text = line.repeat(job.repeats);
  } else if (job.specKind === "middle-east-near-miss") {
    const line = `${[
      "Emirates ID: 784-1990-1234567-1",
      "Saudi ID: 1234567890",
      "Israel Teudat Zehut: 123456780",
      "TC Kimlik No: 12345678901",
      "UAE VAT number: 100000000000004",
      "Saudi VAT number: 300000000000004",
      "National ID: 12345678",
      "Civil ID: 12345678",
    ].join("\n")}\n`;
    text = line.repeat(job.repeats);
  } else if (job.specKind === "asia-pacific-near-miss") {
    const line = `${[
      "My Number: 123456789010",
      "Corporate Number: 8700110005902",
      "IRD number: 49091851",
      "Indonesia NIK: 4101011505980001",
      "Thai national ID: 3-1006-02602-43-7",
      "Malaysia MyKad: 900101-17-5678",
      "Korean RRN: 900101-5234567",
      "Medicare number: 2123 45671 1",
    ].join("\n")}\n`;
    text = line.repeat(job.repeats);
  } else {
    throw new Error(`Unknown adversarial input: ${job.specKind}`);
  }

  const detector = makeDetector(core, job.preset);
  await detector.detect(RECORD);

  const started = performance.now();
  const result = await detector.detect(text);
  const elapsedMs = performance.now() - started;

  return {
    kind: "adversarial",
    name: job.name,
    bytes: Buffer.byteLength(text, "utf8"),
    elapsedMs,
    detections: result.detections.length,
    peakRssMiB: process.resourceUsage().maxRSS / 1024,
  };
}

async function runFailure(core) {
  const sensitiveMarker = "person@acme.invalid";
  const limited = new core.OpenRedaction({ maxInputSize: 1024 });
  const oversized = `Synthetic contact ${sensitiveMarker} ${"x".repeat(4096)}`;

  let blocked = false;
  let sanitized = false;
  let errorMessage = "";
  try {
    await limited.detect(oversized);
  } catch (error) {
    blocked = true;
    errorMessage = error instanceof Error ? error.message : String(error);
    sanitized =
      !errorMessage.includes(sensitiveMarker) &&
      !errorMessage.includes("Synthetic contact");
  }

  const detector = new core.OpenRedaction();
  const result = await detector.detect(`Contact ${sensitiveMarker}`);

  return {
    kind: "failure",
    blocked,
    sanitized,
    redactedRemovesMarker: !result.redacted.includes(sensitiveMarker),
    errorMessage,
  };
}

async function runWorkerJob(job) {
  const core = await import(
    new URL("../packages/core/dist/index.mjs", import.meta.url).href
  );

  if (job.kind === "scale") {
    return runScale(core, job);
  }
  if (job.kind === "detector") {
    return runDetector(core, job);
  }
  if (job.kind === "adversarial") {
    return runAdversarial(core, job);
  }
  if (job.kind === "failure") {
    return runFailure(core);
  }
  throw new Error(`Unknown job kind: ${job.kind}`);
}

function runIsolated(job) {
  const proc = spawnSync(
    process.execPath,
    [
      `--max-old-space-size=${HEAP_LIMIT_MB}`,
      SCRIPT_PATH,
      "--worker",
      JSON.stringify(job),
    ],
    {
      encoding: "utf8",
      timeout: CASE_TIMEOUT_MS,
      killSignal: "SIGKILL",
      maxBuffer: 4 * MIB,
    },
  );

  if (proc.error) {
    return { ok: false, error: proc.error.message };
  }
  if (proc.status !== 0) {
    const stderr = (proc.stderr ?? "").trim().slice(0, 500);
    return {
      ok: false,
      error: `worker exited with status ${proc.status}: ${stderr}`,
    };
  }

  try {
    const lastLine = proc.stdout.trim().split("\n").at(-1) ?? "";
    return { ok: true, data: JSON.parse(lastLine) };
  } catch (error) {
    return {
      ok: false,
      error: `invalid worker output: ${error.message}`,
    };
  }
}

function formatNumber(value, digits = 2) {
  return Number.isFinite(value) ? value.toFixed(digits) : "n/a";
}

function printScaling(results) {
  console.log("\nInput-size scaling (median of 2-3 runs per isolated process)");
  console.log(
    "preset     bytes     median ms  ms/MiB  detections  peak RSS MiB",
  );

  for (const row of results) {
    console.log(
      [
        row.preset.padEnd(10),
        String(row.bytes).padStart(8),
        formatNumber(row.medianMs).padStart(10),
        formatNumber(row.medianMs / (row.bytes / MIB)).padStart(7),
        String(row.detections).padStart(11),
        formatNumber(row.peakRssMiB, 1).padStart(13),
      ].join(" "),
    );
  }

  console.log(
    `\nRelative scaling (size ratio vs time ratio; exponent 1 = linear; budget <= ${MAX_SCALING_EXPONENT.toFixed(2)})`,
  );
  for (const preset of PRESETS) {
    const rows = results
      .filter((row) => row.preset === preset)
      .sort((a, b) => a.bytes - b.bytes);
    if (rows.length !== SIZES.length) {
      console.log(`${preset}: incomplete (${rows.length}/${SIZES.length})`);
      continue;
    }

    const steps = [];
    for (let i = 1; i < rows.length; i++) {
      const sizeRatio = rows[i].bytes / rows[i - 1].bytes;
      const timeRatio =
        rows[i - 1].medianMs > 0
          ? rows[i].medianMs / rows[i - 1].medianMs
          : Number.NaN;
      steps.push(
        `${formatNumber(sizeRatio, 0)}x size -> ${formatNumber(timeRatio)}x time`,
      );
    }

    const fullSizeRatio = rows.at(-1).bytes / rows[0].bytes;
    const fullTimeRatio = rows.at(-1).medianMs / rows[0].medianMs;
    const exponent = Math.log(fullTimeRatio) / Math.log(fullSizeRatio);

    console.log(
      `${preset.padEnd(10)} ${steps.join("; ")}; exponent ${formatNumber(exponent)}`,
    );
  }
}

function printDetectors(results, title) {
  const width = Math.max(21, ...results.map((row) => row.type.length));
  console.log(`\n${title} (500 labelled candidates, isolated process)`);
  console.log(
    `${"detector".padEnd(width)} median ms  ms/1k   detections  peak RSS MiB`,
  );

  for (const row of results) {
    console.log(
      [
        row.type.padEnd(width),
        formatNumber(row.medianMs).padStart(9),
        formatNumber(row.msPer1k).padStart(6),
        String(row.detections).padStart(11),
        formatNumber(row.peakRssMiB, 1).padStart(13),
      ].join(" "),
    );
  }
}

function printAdversarial(results) {
  const width = Math.max(23, ...results.map((row) => row.name.length));
  console.log("\nAdversarial inputs (government preset, isolated process)");
  console.log(
    `${"case".padEnd(width)} bytes     elapsed ms  detections  peak RSS MiB`,
  );

  for (const row of results) {
    console.log(
      [
        row.name.padEnd(width),
        String(row.bytes).padStart(8),
        formatNumber(row.elapsedMs).padStart(12),
        String(row.detections).padStart(11),
        formatNumber(row.peakRssMiB, 1).padStart(13),
      ].join(" "),
    );
  }
}

function main() {
  const failures = [];
  const scale = [];
  const detectors = [];
  const adversarial = [];

  for (const preset of PRESETS) {
    for (const bytes of SIZES) {
      const result = runIsolated({ kind: "scale", preset, bytes });
      if (result.ok) {
        scale.push(result.data);
      } else {
        failures.push(`scale ${preset} ${bytes} bytes: ${result.error}`);
      }
    }
  }

  for (const preset of PRESETS) {
    const rows = scale
      .filter((row) => row.preset === preset)
      .sort((a, b) => a.bytes - b.bytes);
    if (rows.length !== SIZES.length) {
      continue;
    }
    const exponent =
      Math.log(rows.at(-1).medianMs / rows[0].medianMs) /
      Math.log(rows.at(-1).bytes / rows[0].bytes);
    if (!Number.isFinite(exponent) || exponent > MAX_SCALING_EXPONENT) {
      failures.push(
        `scale ${preset}: exponent ${formatNumber(exponent)} exceeds near-linear budget ${MAX_SCALING_EXPONENT.toFixed(2)}`,
      );
    }
  }

  for (const types of [
    AFRICA_TYPES,
    MIDDLE_EAST_TYPES,
    ASIA_PACIFIC_TYPES,
    CENTRAL_ASIA_TYPES,
  ]) {
    for (const type of types) {
      const result = runIsolated({
        kind: "detector",
        type,
        candidates: DETECTOR_CANDIDATES,
      });
      if (result.ok) {
        detectors.push(result.data);
      } else {
        failures.push(`detector ${type}: ${result.error}`);
      }
    }
  }

  for (const adversarialCase of ADVERSARIAL_CASES) {
    const result = runIsolated({ kind: "adversarial", ...adversarialCase });
    if (result.ok) {
      adversarial.push(result.data);
    } else {
      failures.push(`adversarial ${adversarialCase.name}: ${result.error}`);
    }
  }

  const failureResult = runIsolated({ kind: "failure" });
  const failureData = failureResult.ok ? failureResult.data : null;
  if (!failureResult.ok) {
    failures.push(`failure behaviour: ${failureResult.error}`);
  }

  console.log(
    `Node ${process.version}, heap limit ${HEAP_LIMIT_MB} MiB, timeout ${CASE_TIMEOUT_MS} ms per case`,
  );
  printScaling(scale);
  printDetectors(
    detectors.filter((row) => AFRICA_TYPES.includes(row.type)),
    "African detectors",
  );
  printDetectors(
    detectors.filter((row) => MIDDLE_EAST_TYPES.includes(row.type)),
    "Middle East detectors",
  );
  printDetectors(
    detectors.filter((row) => ASIA_PACIFIC_TYPES.includes(row.type)),
    "Asia-Pacific detectors",
  );
  printDetectors(
    detectors.filter((row) => CENTRAL_ASIA_TYPES.includes(row.type)),
    "Central Asian detectors",
  );
  printAdversarial(adversarial);

  console.log("\nFailure behaviour");
  if (failureData) {
    console.log(
      `oversized blocked: ${failureData.blocked}; error sanitized: ${failureData.sanitized}; redaction removes email: ${failureData.redactedRemovesMarker}`,
    );
    if (
      !failureData.blocked ||
      !failureData.sanitized ||
      !failureData.redactedRemovesMarker
    ) {
      failures.push("failure behaviour check did not pass");
    }
  }

  const detectorMismatches = detectors.filter(
    (row) => row.detections !== row.candidates,
  );
  for (const row of detectorMismatches) {
    failures.push(
      `detector ${row.type}: expected ${row.candidates} detections, got ${row.detections}`,
    );
  }

  if (failures.length > 0) {
    console.log("\nFailures:");
    for (const failure of failures) {
      console.log(`- ${failure}`);
    }
    process.exitCode = 1;
  } else {
    console.log(
      "\nAll bounded baseline cases completed without timeout or memory failure.",
    );
  }
}

if (process.argv[2] === "--worker") {
  const job = JSON.parse(process.argv[3] ?? "{}");
  const result = await runWorkerJob(job);
  process.stdout.write(`${JSON.stringify(result)}\n`);
} else {
  main();
}
