import { foldCase, StringMatcher } from "./StringMatcher";

export function escapeRegex(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

interface Redaction {
  value: string;
  placeholder: string;
  position: [number, number];
}

/**
 * Replace each detection in `text` with its placeholder.
 *
 * Each detection is replaced at its own position first. Other copies of the
 * same value are then replaced too, so a value repeated without its context
 * keyword does not leak, but only where the copy stands alone: never inside a
 * longer run of letters or digits ("NORD-12345678" inside "NORD-123456789"),
 * and never inside a span that was already replaced.
 *
 * Runs in time linear in the text and the detected values: copies are found
 * with one multi-string scan, not a RegExp per value, so a long or repeated
 * value cannot make redaction slow or throw.
 */
export function applyRedactions(text: string, detections: Redaction[]): string {
  const byStartDesc = detections
    .filter((d) => d.value)
    .sort((a, b) => b.position[0] - a.position[0]);

  const spans: Span[] = [];
  let lowestReplacedStart = Number.POSITIVE_INFINITY;

  for (const { value, placeholder, position } of byStartDesc) {
    const [start, end] = position;
    const fitsUnreplaced = end <= lowestReplacedStart;

    if (fitsUnreplaced && text.slice(start, end) === value) {
      spans.push({ start, end, placeholder });
      lowestReplacedStart = start;
    }
  }

  spans.reverse();

  return splice(text, [
    ...spans,
    ...findStandaloneCopies(text, byStartDesc, spans),
  ]);
}

interface Span {
  start: number;
  end: number;
  placeholder: string;
}

const LETTER_OR_DIGIT = /[\p{L}\p{N}]/u;

/** True when `index` falls between the two halves of a surrogate pair. */
function splitsSurrogatePair(text: string, index: number): boolean {
  const high = text.charCodeAt(index - 1);
  const low = text.charCodeAt(index);

  return high >= 0xd800 && high <= 0xdbff && low >= 0xdc00 && low <= 0xdfff;
}

function isLetterOrDigitAt(
  text: string,
  index: number,
  before: boolean,
): boolean {
  if (index < 0 || index >= text.length) {
    return false;
  }

  const codePoint =
    before && index > 0 && /[\uDC00-\uDFFF]/.test(text[index])
      ? text.slice(index - 1, index + 1)
      : String.fromCodePoint(text.codePointAt(index) as number);

  return LETTER_OR_DIGIT.test(codePoint);
}

/**
 * Copies of detected values outside `taken`, standing alone, leftmost and then
 * longest first, never overlapping each other.
 */
function findStandaloneCopies(
  text: string,
  detections: Redaction[],
  taken: Span[],
): Span[] {
  const placeholderFor = new Map<string, string>();

  for (const { value, placeholder } of detections) {
    const key = foldCase(value);

    if (!placeholderFor.has(key)) {
      placeholderFor.set(key, placeholder);
    }
  }

  if (placeholderFor.size === 0) {
    return [];
  }

  // takenBefore[i]: how many units before index i are already replaced.
  const takenBefore = new Uint32Array(text.length + 1);
  let takenIndex = 0;

  for (let i = 0; i < text.length; i++) {
    while (takenIndex < taken.length && taken[takenIndex].end <= i) {
      takenIndex++;
    }

    const inTaken = takenIndex < taken.length && taken[takenIndex].start <= i;
    takenBefore[i + 1] = takenBefore[i] + (inTaken ? 1 : 0);
  }

  // A replaced span reads as its placeholder, which starts and ends with a
  // bracket: a copy right next to it stands alone.
  const isWordCharAt = (index: number, before: boolean) =>
    !isTaken(index) && isLetterOrDigitAt(text, index, before);
  const isTaken = (index: number) =>
    index >= 0 &&
    index < text.length &&
    takenBefore[index + 1] - takenBefore[index] === 1;

  const candidates = new StringMatcher(placeholderFor.keys())
    .findAll(text)
    .filter(
      ({ start, end }) =>
        !splitsSurrogatePair(text, start) &&
        !splitsSurrogatePair(text, end) &&
        !isWordCharAt(start - 1, true) &&
        !isWordCharAt(end, false),
    )
    .sort((a, b) => a.start - b.start || b.end - a.end);

  const copies: Span[] = [];
  let lastEnd = 0;

  for (const { start, end, needle } of candidates) {
    const overlapsTaken = takenBefore[end] - takenBefore[start] > 0;

    if (start < lastEnd || overlapsTaken) {
      continue;
    }

    copies.push({
      start,
      end,
      placeholder: placeholderFor.get(needle) as string,
    });
    lastEnd = end;
  }

  return copies;
}

/** Replace non-overlapping spans in one pass. */
function splice(text: string, spans: Span[]): string {
  const parts: string[] = [];
  let cursor = 0;

  for (const { start, end, placeholder } of spans.sort(
    (a, b) => a.start - b.start,
  )) {
    parts.push(text.slice(cursor, start), placeholder);
    cursor = end;
  }
  parts.push(text.slice(cursor));

  return parts.join("");
}

export function restoreRedacted(
  redactedText: string,
  redactionMap: Record<string, string>,
): string {
  let restored = redactedText;

  for (const [placeholder, value] of Object.entries(redactionMap)) {
    restored = restored.replace(
      new RegExp(escapeRegex(placeholder), "g"),
      value,
    );
  }

  return restored;
}
