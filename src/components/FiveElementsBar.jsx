import React from 'react';
import { ELEMENTS } from '../utils/sajuConstants';
import { ShieldCheck, AlertCircle, Sparkles } from 'lucide-react';

export default function FiveElementsBar({ elementsScore, yongShinInfo }) {
  const elemList = Object.keys(ELEMENTS).map((key) => {
    const elem = ELEMENTS[key];
    const count = elementsScore.counts[key] || 0;
    const percentage = elementsScore.percentages[key] || 0;
    return { ...elem, count, percentage };
  });

  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/60">
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <div>
          <h3 className="text-lg font-bold text-amber-300 font-serif flex items-center space-x-2">
            <span>五行 (목·화·토·금·수) 밸런스 분석</span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            우주 만물을 구성하는 5가지 원소의 분포 비율과 나를 살리는 용신(用神) 분석
          </p>
        </div>
        <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          오행 8자 분포
        </span>
      </div>

      {/* Five Elements Bar Breakdown */}
      <div className="space-y-4 mb-8">
        {elemList.map((item) => (
          <div key={item.key} className="space-y-1.5">
            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <span className="text-base">{item.symbol}</span>
                <span className="font-bold text-slate-200">{item.korean} ({item.hanja})</span>
                <span className="text-slate-400 font-sans text-[11px]">- {item.traits.join(', ')}</span>
              </div>
              <div className="flex items-center space-x-2 font-mono">
                <span className="text-slate-300 font-bold">{item.count}개</span>
                <span className="text-amber-400 font-medium">({item.percentage}%)</span>
              </div>
            </div>

            {/* Bar */}
            <div className="w-full bg-slate-950/80 h-3 rounded-full overflow-hidden p-0.5 border border-slate-800">
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${item.percentage}%`,
                  backgroundColor: item.color,
                  boxShadow: `0 0 10px ${item.color}80`
                }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Key Elements Advice Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Dominant Element Card */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-amber-500/30 flex items-start space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center shrink-0 border border-amber-500/40">
            <Sparkles className="w-5 h-5 text-amber-400" />
          </div>
          <div>
            <div className="text-xs text-amber-400 font-semibold mb-1">주 오행 (Dominant Energy)</div>
            <div className="text-sm font-bold text-slate-100 mb-1">
              {elementsScore.dominant.korean} ({elementsScore.dominant.hanja}) - {elementsScore.counts[elementsScore.dominant.key]}개 보유
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              당신의 사주에서 가장 강력하게 작용하는 본질적 에너지로, {elementsScore.dominant.traits[0]}의 자질이 매우 두드러집니다.
            </p>
          </div>
        </div>

        {/* Yong-Shin (Beneficial Element) Card */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-emerald-500/30 flex items-start space-x-3">
          <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center shrink-0 border border-emerald-500/40">
            <ShieldCheck className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <div className="text-xs text-emerald-400 font-semibold mb-1">나를 살리는 용신 (用神)</div>
            <div className="text-sm font-bold text-slate-100 mb-1">
              [{yongShinInfo.yongShin.korean}] 및 [{yongShinInfo.huiShin.korean}] 기운
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {yongShinInfo.statusText} 행운 아이템({yongShinInfo.yongShin.luckyItems})을 적극 활용하세요.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
