const PLACEHOLDER = /(\[[A-Z0-9_]+(?:_[^\]\s]*)?\])/;

/** Renders redacted output with each `[PLACEHOLDER]` drawn as a signal-green redaction bar. */
export default function RedactedText({ text }: { text: string }) {
  return (
    <>
      {text.split(PLACEHOLDER).map((part, index) => {
        if (index % 2 === 0) {
          return part;
        }

        return (
          <mark
            // biome-ignore lint/suspicious/noArrayIndexKey: split output is positional and static per render
            key={index}
            className="rounded-[2px] bg-signal px-1 text-ink"
          >
            {part}
          </mark>
        );
      })}
    </>
  );
}
