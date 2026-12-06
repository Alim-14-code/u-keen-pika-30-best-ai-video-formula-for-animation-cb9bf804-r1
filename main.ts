// Best AI Video Formula for Animation — R1 entry generator (LOCK-3).
// Writes one compact, repeatable AI animation video formula (994 chars,
// inside the 1-1000 gate) to /output/entry.txt. Stdlib only, Node 22.
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = `FORMULA LOCK-3. Character: one sheet (species, face, clothes, palette) + fixed seed 4242 + same ref image in every scene prompt. Sound: one voice per character, one SFX bed, one music cue. Quality: 9:16, 24fps, Pixar 3D, soft warm light, motion 0.4.
TEMPLATE: '[STYLE] [SHEET] [ACTION] [SETTING], [LIGHT], seed 4242, camera [SHOT], motion 0.4, 24fps.'
WORKFLOW: 1) write the sheet once; 2) lock seed + ref image; 3) generate scene 1, freeze its last frame as the next ref; 4) same voice, SFX and music; 5) re-seed on drift.
TOOLS: Kling 2.1 video, ElevenLabs voice, Suno score, CapCut edit.
MILO: S1 'Milo, small orange tabby, big green eyes, blue knitted scarf, walks in gentle rain, lantern unlit, seed 4242.' S2 'Same Milo, lantern lights warm gold, rain turns to sparkles.' S3 'Same Milo shares the light with friends under one big umbrella, same meow voice, piano + rain bed.'
CARRY-OVER: last frame of each scene becomes the next scene's ref image; seed, sheet, voice, music never change.`;

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY + "\n", "utf8");
console.log(`wrote ${ENTRY.length} chars to ${out}`);
