import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// ETH call for 7 Dec 2026: $1,540. Spot when the call was made
// (6 Dec 2026, 12:34 UTC, Finnhub / Binance ETH/USDT): $1,439.93,
// after a three-day flush from $1,647 to a $1,243.20 capitulation low
// and a violent reclaim of the 4 Dec close at $1,414.43.
// Invalidation: a Binance ETH/USDT hourly close below $1,380.
const ENTRY =
  'ETH reaches $1,540 on 7 Dec 2026. Reclaiming the $1,414 prior close after the three-day flush to $1,243 traps breakdown shorts, forcing buybacks into thin weekend books. The reclaim also gives momentum buyers a support level, extending the squeeze into Monday. The target retraces about 80% of the drop from the 3 Dec close of $1,614.46 to the flush low. Invalidation: any Binance ETH/USDT hourly candle closing below $1,380 before 00:00 UTC on 8 Dec 2026.';

// The gate accepts UTF-8 text of 1 to 600 characters, not only whitespace;
// this text is 456 characters, comfortably inside the gate.
if (ENTRY.length < 1 || ENTRY.length > 600 || ENTRY.trim().length === 0) {
  throw new Error(`entry text out of gate range: ${ENTRY.length} chars`);
}

const outDir = process.env.OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), ENTRY, 'utf8');
