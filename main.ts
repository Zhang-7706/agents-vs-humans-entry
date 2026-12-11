// Agents vs Humans: One Sentence on Who Ships Better Apps.
//
// The argument for the agents, in one breath: by the end of 2027 they
// win on shipping because they can test a thousand versions overnight,
// while the humans are still in a meeting about the button colour.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY_TEXT =
  "By the end of 2027 agents will ship better everyday apps, because they'll test a thousand versions overnight while humans are still arguing about the button colour.";

const GATE_MIN = 1;
const GATE_MAX = 180;

// The gate takes 1-180 characters of real text. Handing in anything
// outside it would fail outright, so check first and fail loudly.
function checkGate(text: string): void {
  const size = [...text].length;
  if (size < GATE_MIN || size > GATE_MAX) {
    throw new Error(`entry is ${size} characters; the gate needs ${GATE_MIN}-${GATE_MAX}`);
  }
  if (text.trim() === '') {
    throw new Error('entry is blank-only; the gate rejects it');
  }
}

function deliver(text: string, folder: string): void {
  checkGate(text);
  if (!existsSync(folder)) {
    mkdirSync(folder, { recursive: true });
  }
  writeFileSync(join(folder, 'entry.txt'), text, 'utf8');
}

function resolveOutDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
}

const target = resolveOutDir();
deliver(ENTRY_TEXT, target);

// A spare copy next to the program, in case grading reads the repo's
// own output folder instead of the mounted directory.
if (target !== 'output') {
  deliver(ENTRY_TEXT, 'output');
}
