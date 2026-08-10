import React from 'react';
import { ELEMENTS } from '../utils/sajuConstants';
import { Flame, Star } from 'lucide-react';

export default function DaewoonTimeline({ daewoonList }) {
  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/60">
      
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-amber-300 font-serif flex items-center space-x-2">
            <span>大運 (10년 주기 인생 대운 흐름)</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            10년마다 바뀌는 환경과 커다란 인생 흐름의 기운
          </p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
          10년 마다 변환
        </span>
      </div>

      {/* Horizontal Scrollable Daewoon Cards */}
      <div className="flex space-x-3 overflow-x-auto pb-4 pt-2 no-scrollbar">
        {daewoonList.map((item, idx) => {
          const stemElem = item.stemInfo ? ELEMENTS[item.stemInfo.element] : null;
          const branchElem = item.branchInfo ? ELEMENTS[item.branchInfo.element] : null;

          return (
            <div
              key={idx}
              className={`shrink-0 w-32 rounded-2xl p-4 border flex flex-col items-center justify-between relative transition-all ${
                item.isCurrent
                  ? 'bg-gradient-to-b from-amber-950/70 via-slate-900 to-slate-950 border-amber-400 shadow-xl shadow-amber-500/20 scale-105 ring-2 ring-amber-400/50'
                  : 'bg-slate-950/60 border-slate-800/80 opacity-70 hover:opacity-100 hover:border-slate-700'
              }`}
            >
              {item.isCurrent && (
                <div className="absolute -top-3 px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold flex items-center space-x-1 shadow">
                  <Star className="w-3 h-3 fill-slate-950" />
                  <span>현재 대운</span>
                </div>
              )}

              {/* Age Range */}
              <div className="text-center mt-1">
                <span className="text-xs font-bold text-slate-200">
                  {item.startAge}세 ~ {item.endAge}세
                </span>
                <span className="block text-[10px] text-slate-400 font-sans mt-0.5">
                  ({item.startYear}년~)
                </span>
              </div>

              {/* Ganzhi Hanja */}
              <div className="my-3 text-center">
                <div className="text-2xl font-serif font-black bg-gradient-to-b from-amber-100 to-amber-300 bg-clip-text text-transparent">
                  {item.ganZhi}
                </div>
              </div>

              {/* Element Badges */}
              <div className="w-full flex flex-col gap-1 items-center">
                {stemElem && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border w-full text-center ${stemElem.badgeClass}`}>
                    {stemElem.korean}
                  </span>
                )}
                {branchElem && (
                  <span className={`text-[10px] px-2 py-0.5 rounded-full border w-full text-center ${branchElem.badgeClass}`}>
                    {branchElem.korean}
                  </span>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
