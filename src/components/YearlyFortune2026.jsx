import React from 'react';
import { Flame, TrendingUp, CheckCircle, Lightbulb, Calendar } from 'lucide-react';

export default function YearlyFortune2026({ yearlyFortune }) {
  const { yearTitle, score, summary, highlight, actionTip, monthlyTrends } = yearlyFortune;

  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-rose-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-rose-950/20 relative overflow-hidden">
      
      {/* Background Decorative Glow */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-lg shadow-rose-500/20">
            <Flame className="w-6 h-6 text-slate-950 fill-slate-950" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-rose-300 font-serif">
              {yearTitle}
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              열정과 추진력이 넘치는 붉은 적마(赤馬)의 해 2026 정밀 세운(歲運)
            </p>
          </div>
        </div>

        <div className="text-right">
          <div className="text-2xl font-black font-mono text-rose-400">
            {score}<span className="text-xs font-normal text-slate-400">점</span>
          </div>
          <span className="text-[10px] text-rose-300 font-medium bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/30">
            대길(大吉) 지수
          </span>
        </div>
      </div>

      {/* Summary Box */}
      <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 mb-6 space-y-3">
        <p className="text-sm text-slate-200 font-medium leading-relaxed">
          {summary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-800/80 text-xs">
          <div className="flex items-start space-x-2 text-rose-300">
            <CheckCircle className="w-4 h-4 shrink-0 text-rose-400 mt-0.5" />
            <div>
              <span className="font-bold block text-slate-300">2026 핵심 하이라이트</span>
              <span className="text-slate-400">{highlight}</span>
            </div>
          </div>

          <div className="flex items-start space-x-2 text-amber-300">
            <Lightbulb className="w-4 h-4 shrink-0 text-amber-400 mt-0.5" />
            <div>
              <span className="font-bold block text-slate-300">성공 액션 팁</span>
              <span className="text-slate-400">{actionTip}</span>
            </div>
          </div>
        </div>
      </div>

      {/* 12 Month Trend Chart */}
      <div>
        <div className="flex items-center justify-between mb-3 text-xs font-semibold text-slate-300">
          <span className="flex items-center space-x-1.5 text-rose-400">
            <TrendingUp className="w-4 h-4" />
            <span>2026년 월별 운세 상승/하강 그래프</span>
          </span>
          <span className="text-slate-400 text-[11px]">1월 ~ 12월</span>
        </div>

        <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5 sm:gap-2">
          {monthlyTrends.map((m, idx) => (
            <div key={idx} className="flex flex-col items-center group">
              <div className="w-full bg-slate-950/80 rounded-xl h-24 p-1 flex flex-col justify-end border border-slate-800 relative">
                <div
                  className="w-full bg-gradient-to-t from-rose-600 to-amber-400 rounded-lg transition-all duration-500 group-hover:brightness-125"
                  style={{ height: `${m.score}%` }}
                />
                
                {/* Tooltip on hover */}
                <div className="absolute bottom-full mb-2 hidden group-hover:block z-10 w-28 bg-slate-950 text-slate-200 text-[10px] p-2 rounded-lg border border-amber-500/40 shadow-xl pointer-events-none left-1/2 transform -translate-x-1/2 text-center">
                  <div className="font-bold text-amber-300">{m.month} ({m.score}점)</div>
                  <div className="text-slate-400 text-[9px] mt-0.5">{m.desc}</div>
                </div>
              </div>
              <span className="text-[10px] font-medium text-slate-400 mt-1">{m.month}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
