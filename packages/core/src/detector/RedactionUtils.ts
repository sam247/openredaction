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
 * longer run of letters or digits ("NORD-12345678" inside "NORD-123456789").
 */
export function applyRedactions(text: string, detections: Redaction[]): string {
  const byStartDesc = detections
    .filter((d) => d.value)
    .sort((a, b) => b.position[0] - a.position[0]);

  let redacted = text;
  let lowestReplacedStart = Number.POSITIVE_INFINITY;

  for (const { value, placeholder, position } of byStartDesc) {
    const [start, end] = position;
    const fitsUnreplaced = end <= lowestReplacedStart;

    if (fitsUnreplaced && redacted.slice(start, end) === value) {
      redacted = redacted.slice(0, start) + placeholder + redacted.slice(end);
      lowestReplacedStart = start;
    }
  }

  for (const { value, placeholder } of byStartDesc) {
    const standalone = new RegExp(
      `(?<![\\p{L}\\p{N}])${escapeRegex(value)}(?![\\p{L}\\p{N}])`,
      "giu",
    );
    redacted = redacted.replace(standalone, placeholder);
  }

  return redacted;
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
