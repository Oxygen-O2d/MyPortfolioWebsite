import React from 'react';
import { PortfolioEdition } from '../../utils/weeklyEdition';

interface KineticMarqueeProps {
  edition: PortfolioEdition;
}

const ITEMS = [
  'FORESTALLERS INTERN',
  'AI PIPELINES',
  'DATA TRANSFORMATION',
  'LOCALPDFRAG',
  'HYBRID RAG + RRF',
  'LANCEDB + FTS5',
  'COMPUTER VISION',
  'YOLOV8 + EASYOCR',
  'AIFORENSICS',
  '9.48 CGPA · RANK #3',
  'AMAZON ML #599',
  'GDG TECH CO-HEAD',
];

export const KineticMarquee: React.FC<KineticMarqueeProps> = ({ edition }) => {
  const isEditorial = edition === 'editorial';
  const track = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Core engineering focus ticker"
      className={`overflow-hidden select-none ${
        isEditorial
          ? 'border-t border-b border-rule bg-linen/55 py-3'
          : 'border-t-2 border-b-2 border-pitch bg-pitch text-white py-3'
      }`}
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center gap-8">
            <span
              className={`font-mono text-[11px] uppercase tracking-[0.16em] ${
                isEditorial ? 'text-graphite font-medium' : 'text-white font-bold'
              }`}
            >
              {item}
            </span>
            <span
              aria-hidden="true"
              className={`text-xs ${isEditorial ? 'text-vermilion' : 'text-cobalt'}`}
            >
              {isEditorial ? '✦' : '■'}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};
