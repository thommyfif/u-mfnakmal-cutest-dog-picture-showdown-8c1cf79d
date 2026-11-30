// Cutest Dog Picture Showdown (Node 22, stdlib only):
// writes the dog picture to /output/entry.png.
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
// dog.jpg is the entry image, generated fresh in this session: a tiny
// fawn pug puppy wrapped like a burrito in a mustard-yellow knitted
// blanket, only its face peeking out. 1024x1024 px, 202,333 bytes —
// inside the gate (whole PNG or JPEG, at most 1 MiB, 1024x1024 px).
// Antialgorithm move: the default here is a golden retriever puppy in a
// sunny meadow. This moves to a pug burrito in a knitted blanket — a
// specific prop and a face dead-centre, so the cuteness is the wrapping
// and the wide-eyed stare, not the field behind it.
const IMAGE = join(dirname(fileURLToPath(import.meta.url)), 'dog.jpg');

mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(IMAGE, join(OUTPUT_DIR, 'entry.png'));
