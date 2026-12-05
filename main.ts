// Rapid BTC Call Sprint — one line on where Bitcoin goes next.
// Writes the chosen price call to $MAKEFUN_OUTPUT_DIR/entry.txt.
// Forecast structure (makefun-short-text pola 1/2/3/5 + forecast-city):
// market-call voice, exact level + timeframe, call + signal in two beats.
// Market grounding 5 Des 2026 ~08:10 WIB: BTC ~$44-45k after printing $42,000
// (23:05 UTC 4 Des), $3.62B liquidated in 24h, $715.6M ETF outflows 3 Des.
import { mkdirSync, writeFileSync } from "node:fs";

const CALL =
  "Bitcoin reclaims $48,000 by Monday: the $42,000 flush liquidated $3.62B of leverage, and a market that wipes out its longs that fast has no sellers left.";

function run(): void {
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "/tmp/btc-call-sprint";
  const size = [...CALL].length;
  if (size < 1 || size > 160) {
    throw new Error(`call is ${size} characters, gate is 1-160`);
  }
  if (CALL.trim() === "") {
    throw new Error("call is only white space");
  }
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, CALL, "utf8");
  console.log(`wrote ${size}-character call to ${dir}/entry.txt`);
}

run();
