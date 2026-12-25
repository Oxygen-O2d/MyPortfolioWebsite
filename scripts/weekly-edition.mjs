#!/usr/bin/env node
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const publicDir = path.join(rootDir, 'public');
const indexHtmlPath = path.join(rootDir, 'index.html');

// Must match src/utils/weeklyEdition.ts (Monday, Jan 6, 2025 00:00:00 UTC)
const EPOCH_MONDAY_UTC_MS = Date.UTC(2025, 0, 6, 0, 0, 0, 0);
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

function getIsoWeek(date) {
  const utc = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const isoWeek = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return { isoWeek, isoYear: utc.getUTCFullYear() };
}

function getEditionForDate(date) {
  const weekIndex = Math.floor((date.getTime() - EPOCH_MONDAY_UTC_MS) / WEEK_MS);
  const isEven = ((weekIndex % 2) + 2) % 2 === 0;
  const edition = isEven ? 'editorial' : 'blueprint';
  const nextEdition = isEven ? 'blueprint' : 'editorial';
  const nextSwap = new Date(EPOCH_MONDAY_UTC_MS + (weekIndex + 1) * WEEK_MS);
  const { isoWeek, isoYear } = getIsoWeek(date);
  return { edition, nextEdition, weekIndex, isoWeek, isoYear, nextSwap };
}

const args = process.argv.slice(2);
const applyAssets = args.includes('--apply');
const dateFlagIdx = args.indexOf('--date');
const targetDate = dateFlagIdx !== -1 && args[dateFlagIdx + 1] ? new Date(args[dateFlagIdx + 1]) : new Date();

if (Number.isNaN(targetDate.getTime())) {
  console.error('Invalid date passed to --date. Example: --date 2026-12-28');
  process.exit(1);
}

const forceIdx = args.indexOf('--edition');
const forced = forceIdx !== -1 ? args[forceIdx + 1]?.toLowerCase() : null;
const info = getEditionForDate(targetDate);
const activeEdition = forced === 'editorial' || forced === 'blueprint' ? forced : info.edition;

const labels = {
  editorial: {
    name: 'Design A — Warm Paper Swiss Editorial',
    themeColor: '#F6F4EF',
  },
  blueprint: {
    name: 'Design C — Technical Blueprint Studio',
    themeColor: '#EBF0F4',
  },
};

console.log(`Date (UTC):     ${targetDate.toISOString()}`);
console.log(`ISO Week:       ${info.isoYear}-W${String(info.isoWeek).padStart(2, '0')} (weekIndex=${info.weekIndex})`);
console.log(`Active Edition: ${activeEdition} (${labels[activeEdition].name})`);
console.log(`Next Swap:      ${info.nextSwap.toISOString()} -> ${info.nextEdition}`);

if (applyAssets) {
  const faviconSrc = path.join(publicDir, `favicon-${activeEdition}.svg`);
  const ogSrc = path.join(publicDir, `og-image-${activeEdition}.svg`);
  const faviconDst = path.join(publicDir, 'favicon.svg');
  const ogDst = path.join(publicDir, 'og-image.svg');

  if (fs.existsSync(faviconSrc)) fs.copyFileSync(faviconSrc, faviconDst);
  if (fs.existsSync(ogSrc)) fs.copyFileSync(ogSrc, ogDst);

  if (fs.existsSync(indexHtmlPath)) {
    let html = fs.readFileSync(indexHtmlPath, 'utf8');
    html = html.replace(
      /<meta name="theme-color" content="[^"]*"\s*\/?>/,
      `<meta name="theme-color" content="${labels[activeEdition].themeColor}" />`
    );
    fs.writeFileSync(indexHtmlPath, html, 'utf8');
  }

  console.log(`Applied ${activeEdition} favicon, og-image, and theme-color (${labels[activeEdition].themeColor}).`);
}
