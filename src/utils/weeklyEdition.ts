export type PortfolioEdition = 'editorial' | 'blueprint';

// Anchor: Monday, January 6, 2025 00:00:00 UTC (deterministic weekly boundary)
const EPOCH_MONDAY_UTC_MS = Date.UTC(2025, 0, 6, 0, 0, 0, 0);
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

export interface WeeklyScheduleInfo {
  edition: PortfolioEdition;
  weekIndex: number;
  isoWeek: number;
  isoYear: number;
  nextSwapIso: string;
  nextEdition: PortfolioEdition;
  isOverride: boolean;
}

export function getIsoWeek(date: Date = new Date()): { isoWeek: number; isoYear: number } {
  const utc = new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
  const dayNum = utc.getUTCDay() || 7;
  utc.setUTCDate(utc.getUTCDate() + 4 - dayNum);
  const yearStart = new Date(Date.UTC(utc.getUTCFullYear(), 0, 1));
  const isoWeek = Math.ceil(((utc.getTime() - yearStart.getTime()) / 86400000 + 1) / 7);
  return { isoWeek, isoYear: utc.getUTCFullYear() };
}

export function getScheduledEdition(date: Date = new Date()): {
  edition: PortfolioEdition;
  nextEdition: PortfolioEdition;
  weekIndex: number;
  isoWeek: number;
  isoYear: number;
  nextSwapIso: string;
} {
  const weekIndex = Math.floor((date.getTime() - EPOCH_MONDAY_UTC_MS) / WEEK_MS);
  // Even weeks -> Editorial (Design A), Odd weeks -> Blueprint (Design C)
  const isEven = ((weekIndex % 2) + 2) % 2 === 0;
  const edition: PortfolioEdition = isEven ? 'editorial' : 'blueprint';
  const nextEdition: PortfolioEdition = isEven ? 'blueprint' : 'editorial';
  const nextSwapMs = EPOCH_MONDAY_UTC_MS + (weekIndex + 1) * WEEK_MS;
  const { isoWeek, isoYear } = getIsoWeek(date);

  return {
    edition,
    nextEdition,
    weekIndex,
    isoWeek,
    isoYear,
    nextSwapIso: new Date(nextSwapMs).toISOString(),
  };
}

export function resolveInitialEdition(): WeeklyScheduleInfo {
  const scheduled = getScheduledEdition();

  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get('edition')?.toLowerCase();
    if (requested === 'editorial' || requested === 'blueprint') {
      return {
        ...scheduled,
        edition: requested,
        isOverride: true,
      };
    }
  }

  return {
    ...scheduled,
    isOverride: false,
  };
}
