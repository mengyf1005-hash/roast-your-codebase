// One Line, No Mercy: Roast Your Codebase —
// u-makoyo-del-one-line-no-mercy-roast-your-codebase-2c9cc8a2
//
// One line, 180 characters or fewer, roasting a codebase: it names a
// specific flaw and lands as a joke on the first read. This program
// writes that line, exactly, to <output>/entry.txt. No trailing
// newline: the file holds the line and nothing else, so its character
// count is the line's character count (166).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  `This codebase has one commit message, 'fix stuff', used 412 times, and the only documentation is a comment that says 'good luck', written by one dev who left in 2019.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
