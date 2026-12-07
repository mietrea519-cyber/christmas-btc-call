// Christmas Day Bitcoin Call — writes one reasoned BTC forecast to /output/entry.txt.
// The text is fixed: the forecast is a judgement call, not a live computation,
// so the program's job is to emit it deterministically, byte for byte.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Bitcoin trades near $47,100 on 7 December, up 7% in a day yet down 38% in a month after sliding to $40,953 over the weekend, its lowest since January 2024. " +
  "The trigger was fear that AI advances could break current encryption, a shock that lifted cybersecurity stocks while crypto sold off. " +
  "The bounce is short-covering, not a reversal: November closed at $60,473, down 22%, with ETF flows weak through the fall. " +
  "Into Christmas, thin holiday liquidity will amplify moves, and no catalyst - no Fed meeting, no fresh ETF wave - stands between now and 25 December. " +
  "Rallies cap near $49,000-$50,000 until the encryption fear is credibly rebutted. " +
  "Call: $44,500 on Christmas Day, range $41,000-$49,000, confidence 55%. " +
  "Wrong if BTC reclaims $52,800 on rising ETF inflows, or a credible rebuttal emerges.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (ENTRY.length < 1 || ENTRY.length > 800) {
  throw new Error(`entry is ${ENTRY.length} chars, outside the 1-800 gate`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
