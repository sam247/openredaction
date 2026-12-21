/**
 * Case-insensitive multi-string search (Aho–Corasick).
 *
 * Finds every occurrence of any needle in one pass over the text, so the cost
 * is linear in the text plus the total needle length, however many needles
 * there are or how long they get. No RegExp is built from the needles.
 */

/**
 * Needles that are suffixes of one another all end at the same position. Cap
 * how many are reported there so crafted needles cannot make a scan quadratic.
 */
const MAX_MATCHES_PER_POSITION = 16;

interface Node {
  next: Map<string, number>;
  fail: number;
  /** Length of the needle ending here, or 0. */
  length: number;
  /** Nearest node on the fail chain that ends a needle, or -1. */
  output: number;
}

export interface StringMatch {
  start: number;
  end: number;
  needle: string;
}

/**
 * Lower-case one UTF-16 unit, keeping the text's length so positions still
 * line up ("İ" lower-cases to two units and is left as is).
 */
function fold(char: string): string {
  const lower = char.toLowerCase();

  return lower.length === 1 ? lower : char;
}

export function foldCase(text: string): string {
  let folded = "";

  for (let i = 0; i < text.length; i++) {
    folded += fold(text[i]);
  }

  return folded;
}

export class StringMatcher {
  private readonly nodes: Node[] = [this.createNode()];
  private readonly needles = new Map<number, string>();

  constructor(needles: Iterable<string>) {
    for (const needle of needles) {
      this.add(needle);
    }
    this.link();
  }

  /** Every match, longest first at each end position. */
  findAll(text: string): StringMatch[] {
    const folded = foldCase(text);
    const matches: StringMatch[] = [];
    let state = 0;

    for (let i = 0; i < folded.length; i++) {
      state = this.step(state, folded[i]);

      let hit = this.terminal(state);

      for (let n = 0; hit !== -1 && n < MAX_MATCHES_PER_POSITION; n++) {
        const end = i + 1;
        const start = end - this.nodes[hit].length;

        matches.push({ start, end, needle: this.needles.get(hit) as string });
        hit = this.nodes[hit].output;
      }
    }

    return matches;
  }

  private createNode(): Node {
    return { next: new Map(), fail: 0, length: 0, output: -1 };
  }

  private add(needle: string): void {
    if (!needle) {
      return;
    }

    const folded = foldCase(needle);
    let state = 0;

    for (let i = 0; i < folded.length; i++) {
      const unit = folded[i];
      let child = this.nodes[state].next.get(unit);

      if (child === undefined) {
        child = this.nodes.length;
        this.nodes.push(this.createNode());
        this.nodes[state].next.set(unit, child);
      }
      state = child;
    }

    if (!this.needles.has(state)) {
      this.nodes[state].length = folded.length;
      this.needles.set(state, needle);
    }
  }

  private link(): void {
    const queue: number[] = [];

    for (const child of this.nodes[0].next.values()) {
      queue.push(child);
    }

    for (let head = 0; head < queue.length; head++) {
      const state = queue[head];

      for (const [unit, child] of this.nodes[state].next) {
        const fail = this.step(this.nodes[state].fail, unit);

        this.nodes[child].fail = fail;
        this.nodes[child].output = this.terminal(fail);
        queue.push(child);
      }
    }
  }

  private step(state: number, unit: string): number {
    let current = state;

    while (current !== 0 && !this.nodes[current].next.has(unit)) {
      current = this.nodes[current].fail;
    }

    return this.nodes[current].next.get(unit) ?? 0;
  }

  private terminal(state: number): number {
    return this.nodes[state].length > 0 ? state : this.nodes[state].output;
  }
}
