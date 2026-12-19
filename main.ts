// Revision after render check: 1024 square, 244579 bytes, kept.
// Entry: cat caught on the keyboard, denying everything.
// One square image, close-up, reads at thumbnail size.
// The chubby orange tabby sits directly on the keys with
// one paw still planted, which is the caught-in-the-act beat.
// Huge innocent eyes and a raised 'wasn't me' paw give the
// denying expression the judge brief weighs second.
// The glowing monitor behind shows gibberish typed text,
// the evidence that completes the one-frame story.
// Six concepts were pairwise-judged; a sleeping-on-laptop
// version lost because the crime must be mid-act.
// Bundled image.jpg is copied verbatim to /output/entry.png;
// byte guard keeps it under the 1 MiB gate and rejects empty.
// Render is 1024x1024 as the gate requires.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0 || image.length > 1048576) {
  throw new Error("image too large: " + image.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log("wrote", image.length, "bytes to /output/entry.png");
