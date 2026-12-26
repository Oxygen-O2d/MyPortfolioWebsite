import React from 'react';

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
  'B.E. COMPUTER ENGINEERING (GTU)',
  'AMAZON ML #599',
  'GDG TECH CO-HEAD',
];

export const KineticMarquee: React.FC = () => {
  const track = [...ITEMS, ...ITEMS];

  return (
    <div
      aria-label="Key skills and projects ticker"
      className="overflow-hidden select-none border-t-2 border-b-2 border-pitch bg-pitch text-white py-3"
    >
      <div className="marquee-track flex w-max items-center gap-8 whitespace-nowrap">
        {track.map((item, i) => (
          <span key={`${item}-${i}`} className="inline-flex items-center gap-8">
            <span className="font-mono text-xs uppercase tracking-[0.14em] text-white font-bold">
              {item}
            </span>
            <span aria-hidden="true" className="text-xs text-cobalt">
              ■
            </span>
          </span>
        ))}
      </div>
    </div>
  );
};
