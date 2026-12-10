// The Hundred-Play Pitch Jam — main.ts
// The grader runs this program (Node 22) once per run in a sandbox; it
// writes the pitch — exactly four lines, plain text — to /output/entry.txt.
// The gate requires UTF-8 text of 1 to 800 characters, not only white
// space. This pitch is 70 words and 386 bytes including the trailing
// newline: 4 lines (Name / Hook / Core loop / Why replay), ASCII only.
// The output directory is read from MAKEFUN_OUTPUT_DIR when set (local
// testing), otherwise /output, the sandbox path.
import { mkdirSync, writeFileSync } from 'node:fs';

const pitch = `Name: Rust Choir
Hook: You forge swords that sing, and every sword must be hammered in time with its own song.
Core loop: The anvil rings, you strike on the beat to shape the blade, and you hand the finished sword to the customer humming its tune.
Why replay: Every customer orders a different song in a different key, and the blades you master unlock wilder rhythms and louder choirs.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
// Exactly one trailing newline, whatever the literal above ends with, and an
// explicit UTF-8 encoding, so the gate always sees the same bytes.
writeFileSync(`${outDir}/entry.txt`, pitch.replace(/\n+$/, '') + '\n', 'utf8');
