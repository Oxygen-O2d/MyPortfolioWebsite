import React from 'react';
import { DiagramProps, IllustrationStep, stepActive, stepDone } from './types';

export const ALPR_VISION_STEPS: IllustrationStep[] = [
  { num: '01', label: 'Vehicle', detail: 'Uploaded vehicle image enters the pipeline.' },
  { num: '02', label: 'Detect', detail: 'YOLOv8 draws a bounding box around the plate.' },
  { num: '03', label: 'Crop', detail: 'Plate region is cropped out of the frame.' },
  { num: '04', label: 'Grayscale', detail: 'Crop is converted to grayscale contrast.' },
  { num: '05', label: 'Text read', detail: 'EasyOCR reads a fictional sample plate: XX00AB1234.' },
];

export const AlprVisionDiagram: React.FC<DiagramProps> = ({ activeStep, isStatic }) => {
  const s = (i: number) => stepActive(activeStep, i, isStatic);
  const d = (i: number) => stepDone(activeStep, i, isStatic);

  const plateColor = s(3) || d(3) ? 'bg-[#D6DCE2] text-[#111]' : 'bg-white text-pitch';

  return (
    <div className="w-full h-full bp-grid p-3 sm:p-5 flex items-center justify-center relative select-none">
      <div className="w-full max-w-[680px] grid grid-cols-12 gap-2.5 sm:gap-4 items-center">
        {/* Left: Vehicle silhouette with YOLOv8 plate box */}
        <div
          className={`col-span-5 border-2 p-2.5 sm:p-3 transition-colors duration-300 ${
            s(0) || s(1) ? 'bg-white border-cobalt bp-shadow-sm' : 'bg-white/95 border-pitch'
          }`}
        >
          <svg viewBox="0 0 140 86" className="w-full h-auto" aria-hidden="true">
            {/* Simple geometric front-view car */}
            <path
              d="M24 44 L36 18 H104 L116 44 H126 V72 H14 V44 Z"
              fill={s(3) ? '#CFD5DC' : '#EBF0F4'}
              stroke="#0D1117"
              strokeWidth="3"
            />
            <path d="M40 23 H100 L108 42 H32 Z" fill="#FFFFFF" stroke="#0D1117" strokeWidth="2" />
            <rect x="20" y="50" width="18" height="10" fill="#FFFFFF" stroke="#0D1117" strokeWidth="2" />
            <rect x="102" y="50" width="18" height="10" fill="#FFFFFF" stroke="#0D1117" strokeWidth="2" />
            {/* License plate area */}
            <rect x="49" y="54" width="42" height="13" fill="#FFFFFF" stroke="#0D1117" strokeWidth="1.5" />
            {/* YOLOv8 Bounding Box */}
            {(s(1) || d(1)) && (
              <rect
                x="44"
                y="49"
                width="52"
                height="23"
                fill="none"
                stroke="#1446D6"
                strokeWidth="3"
                strokeDasharray={s(1) ? '0' : '4 2'}
              />
            )}
            <rect x="22" y="72" width="18" height="8" fill="#0D1117" />
            <rect x="100" y="72" width="18" height="8" fill="#0D1117" />
          </svg>
          <div className="mt-1.5 flex items-center justify-between font-mono text-xs font-bold uppercase text-pitch">
            <span>{s(1) ? 'YOLOv8 Box' : 'Vehicle'}</span>
            {s(1) && <span className="text-cobalt">02</span>}
          </div>
        </div>

        {/* Right: Crop → Grayscale → Fictional Text Read */}
        <div className="col-span-7 flex flex-col gap-2">
          {/* Crop + Grayscale Plate Bar */}
          <div className="grid grid-cols-2 gap-2">
            <div
              className={`border-2 p-2.5 text-center transition-colors duration-300 ${
                s(2) ? 'bg-cobalt text-white border-pitch' : 'bg-white text-pitch border-pitch/60'
              }`}
            >
              <div className="font-mono text-xs font-bold uppercase">03 Crop</div>
              <div className="mt-1.5 h-6 border-2 border-current flex items-center justify-center font-mono text-xs font-bold">
                PLATE
              </div>
            </div>

            <div
              className={`border-2 p-2.5 text-center transition-colors duration-300 ${
                s(3) ? 'bg-pitch text-white border-pitch' : 'bg-[#D6DCE2] text-pitch border-pitch/60'
              }`}
            >
              <div className="font-mono text-xs font-bold uppercase">04 Gray</div>
              <div className="mt-1.5 h-6 bg-gradient-to-r from-[#222] via-[#888] to-[#eee] border border-current" />
            </div>
          </div>

          {/* 05 OCR Fictional Output */}
          <div
            className={`border-2 p-2.5 sm:p-3 transition-colors duration-300 ${
              s(4) ? 'bg-cobalt text-white border-pitch bp-shadow-sm' : `${plateColor} border-pitch`
            }`}
          >
            <div className="flex items-center justify-between font-mono text-xs font-bold uppercase mb-1">
              <span>05 EasyOCR</span>
              <span className={s(4) ? 'text-white' : 'text-pitch/75'}>Sample</span>
            </div>
            <div
              className={`border-2 px-3 py-1.5 text-center font-mono text-base sm:text-lg font-bold tracking-[0.14em] tabular-nums ${
                s(4) ? 'bg-white text-pitch border-pitch' : 'bg-blueprint/60 text-pitch border-pitch/50'
              }`}
            >
              XX00AB1234
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-2.5 left-3 right-3 sm:left-5 sm:right-5 grid grid-cols-5 gap-1.5">
        {ALPR_VISION_STEPS.map((item, idx) => (
          <div
            key={item.num}
            className={`h-1.5 transition-colors duration-300 ${
              s(idx) ? 'bg-cobalt' : d(idx) ? 'bg-pitch' : 'bg-pitch/20'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
