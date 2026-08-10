import React from 'react';
import { ELEMENTS } from '../utils/sajuConstants';

export default function SajuChartGrid({ pillars }) {
  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/60">
      
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-amber-300 font-serif flex items-center space-x-2">
            <span>四柱八字 命照表</span>
            <span className="text-xs font-sans font-normal text-slate-400"> (사주팔자 정밀 명조표)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            태어난 년(年), 월(月), 일(日), 시(時)의 4개 기둥과 8글자 천간/지지 십성 분석
          </p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
          오행 & 십성
        </span>
      </div>

      {/* Grid: 4 Pillars */}
      <div className="grid grid-cols-4 gap-2 sm:gap-4">
        {pillars.map((p, idx) => {
          const stemElem = ELEMENTS[p.ganElement];
          const branchElem = ELEMENTS[p.zhiElement];

          return (
            <div
              key={idx}
              className={`flex flex-col items-center rounded-2xl p-3 sm:p-4 border transition-all hover:scale-[1.02] ${
                p.title.includes('일주')
                  ? 'bg-gradient-to-b from-amber-950/40 via-slate-900 to-slate-950 border-amber-500/50 shadow-lg shadow-amber-500/10'
                  : 'bg-slate-950/60 border-slate-800/80 hover:border-slate-700'
              }`}
            >
              {/* Pillar Title */}
              <div className="text-center mb-3">
                <span className={`text-[11px] font-bold px-2 py-0.5 rounded-full border ${
                  p.title.includes('일주')
                    ? 'bg-amber-500 text-slate-950 font-bold border-amber-300'
                    : 'bg-slate-900 text-slate-400 border-slate-800'
                }`}>
                  {p.title.split(' ')[0]}
                </span>
                {p.title.includes('일주') && (
                  <span className="block text-[10px] text-amber-400 font-semibold mt-1">★ 본인(日主)</span>
                )}
              </div>

              {/* 천간 (Heavenly Stem) Card */}
              <div className="w-full flex flex-col items-center p-3 sm:p-4 rounded-xl bg-slate-900/90 border border-slate-800 mb-2 relative overflow-hidden group">
                <span className="text-[10px] text-slate-400 font-medium mb-1">
                  {p.shiShen.name}
                </span>
                <span className="text-3xl sm:text-4xl font-serif font-black mb-1 bg-gradient-to-b from-amber-100 to-amber-300 bg-clip-text text-transparent drop-shadow">
                  {p.ganHanja}
                </span>
                <span className="text-xs text-slate-300 font-semibold mb-1">
                  {p.ganKorean}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${stemElem?.badgeClass}`}>
                  {stemElem?.korean}
                </span>
              </div>

              {/* 지지 (Earthly Branch) Card */}
              <div className="w-full flex flex-col items-center p-3 sm:p-4 rounded-xl bg-slate-900/90 border border-slate-800 mb-3 relative overflow-hidden group">
                <span className="text-[10px] text-slate-400 font-medium mb-1">
                  {p.zhiAnimal}띠
                </span>
                <span className="text-3xl sm:text-4xl font-serif font-black mb-1 bg-gradient-to-b from-amber-100 to-amber-300 bg-clip-text text-transparent drop-shadow">
                  {p.zhiHanja}
                </span>
                <span className="text-xs text-slate-300 font-semibold mb-1">
                  {p.zhiKorean}
                </span>
                <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium border ${branchElem?.badgeClass}`}>
                  {branchElem?.korean}
                </span>
              </div>

              {/* 십이운성 (12 Life Stage) */}
              <div className="w-full text-center py-1.5 px-2 rounded-lg bg-slate-900/60 border border-slate-800 text-xs mb-2">
                <span className="text-slate-400 block text-[10px]">십이운성</span>
                <span className="text-amber-300 font-semibold">{p.diShi.name}</span>
              </div>

              {/* 신살 (Shin-Sal Badges) */}
              <div className="w-full flex flex-wrap gap-1 justify-center mt-auto">
                {p.shinSals.length > 0 ? (
                  p.shinSals.map((s, sIdx) => (
                    <span
                      key={sIdx}
                      className={`text-[9px] px-1.5 py-0.5 rounded border font-medium ${s.badge}`}
                      title={s.desc}
                    >
                      {s.name.split(' ')[0]}
                    </span>
                  ))
                ) : (
                  <span className="text-[10px] text-slate-600 font-sans">-</span>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
