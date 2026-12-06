// Entry for make.fun: The Hundred-Play Pitch Jam.
// One original game pitch in exactly four lines — Name, Hook, Core
// loop, Why replay — within 120 words / 800 characters, plain text.
// Replayability first: a new map, new cargo, new temper every run.
import { mkdirSync, writeFileSync } from 'node:fs';

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', "Name: Last Train Home\nHook: A one-tap railway builder where every track you lay is also the timer — the train is always coming.\nCore loop: In the first 30 seconds you lay three track pieces, flip one switch, and pray the train makes the curve.\nWhy replay: The map, the cargo and the train's temper are reshuffled every run, so no two commutes ever derail the same way.");
