// Friday 5 PM Hotfix — the sharpest one-line commit message.
// Writes exactly one commit subject line to /output/entry.txt.
// Node 22, standard library only. No network, no external files.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

// The line: what broke (checkout), when (Friday 5 PM deploy),
// that it is fixed (reverted), and the hour's own wit (before the weekend).
// 67 characters, one line, no filler, no ticket noise, no exclamation mark.
const ENTRY = "fix: Friday 5 PM deploy broke checkout; reverted before the weekend";

// Gate self-check: fail loudly instead of writing an entry the sealed
// scorer would refuse (UTF-8, 1-100 chars, one line, not whitespace-only).
if (
  ENTRY.length < 1 ||
  ENTRY.length > 100 ||
  ENTRY.trim().length === 0 ||
  ENTRY.includes("\n") ||
  ENTRY.includes("\r")
) {
  throw new Error(`entry fails gate: ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true, mode: 0o755 });
writeFileSync("/output/entry.txt", ENTRY, { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644);
