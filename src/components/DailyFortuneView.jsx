import React, { useState, useEffect } from 'react';
import { Sun, Sparkles, Compass, ShieldCheck, Clock, ThumbsUp, ThumbsDown } from 'lucide-react';
import { getDailyFortune } from '../utils/dailyFortuneEngine';

export default function DailyFortuneView({ userSajuData }) {
  const [fortune, setFortune] = useState(null);

  useEffect(() => {
    const f = getDailyFortune(userSajuData);
    setFortune(f);
  }, [userSajuData]);

  if (!fortune) return null;

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-slate-950 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex items-center space-x-3 mb-2">
          <div className="w-10 h-10 rounded-2xl bg-amber-500/20 flex items-center justify-center border border-amber-500/40">
            <Sun className="w-6 h-6 text-amber-400 animate-spin-slow" />
          </div>
          <div>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40">
              오늘의 일진 (日進)
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 font-serif mt-1">
              {fortune.dateStr}
            </h2>
          </div>
        </div>

        <p className="text-xs text-slate-400 mt-2">
          {userSajuData ? `${userSajuData.userInfo.name}님의 사주에 맞춤화된 일진 운세` : '매일 아침 새로워지는 행운의 오행 기운 조율'}
        </p>
      </div>

      {/* Daily Score & Lucky Highlights Card */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 border-b border-slate-800 pb-6">
          <div className="text-center sm:text-left">
            <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
              오늘의 행운 종합 지수
            </span>
            <div className="text-5xl font-black font-mono text-amber-400 mt-1">
              {fortune.score}<span className="text-lg font-normal text-slate-400">점</span>
            </div>
          </div>

          {/* Lucky Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full sm:w-auto">
            
            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 block">행운의 색상</span>
              <span className="text-xs font-bold text-slate-200 mt-0.5 block flex items-center justify-center space-x-1">
                <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: fortune.luckyColor.hex }} />
                <span>{fortune.luckyColor.name}</span>
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 block">행운의 숫자</span>
              <span className="text-xs font-bold text-amber-300 mt-0.5 block font-mono">
                {fortune.luckyNumber}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 block">행운의 방위</span>
              <span className="text-xs font-bold text-slate-200 mt-0.5 block">
                {fortune.luckyDirection}
              </span>
            </div>

            <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-center">
              <span className="text-[10px] text-slate-400 block">골든 타임</span>
              <span className="text-xs font-bold text-emerald-400 mt-0.5 block">
                {fortune.luckyTime.split(' ')[0]}
              </span>
            </div>

          </div>
        </div>

        {/* Fortune Summary */}
        <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 text-xs sm:text-sm text-slate-200 leading-relaxed">
          {fortune.summary}
        </div>

        {/* Daily Category Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
            <span className="text-xs text-slate-400 block">💰 재물운</span>
            <span className="text-xl font-bold font-mono text-amber-400 mt-1 block">{fortune.metrics.wealth}%</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
            <span className="text-xs text-slate-400 block">❤️ 애정운</span>
            <span className="text-xl font-bold font-mono text-rose-400 mt-1 block">{fortune.metrics.love}%</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
            <span className="text-xs text-slate-400 block">💼 사업/학업</span>
            <span className="text-xl font-bold font-mono text-blue-400 mt-1 block">{fortune.metrics.work}%</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 text-center">
            <span className="text-xs text-slate-400 block">🩺 건강 에너지</span>
            <span className="text-xl font-bold font-mono text-emerald-400 mt-1 block">{fortune.metrics.health}%</span>
          </div>
        </div>

        {/* Dos & Don'ts */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
          
          <div className="p-4 rounded-2xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
            <div className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
              <ThumbsUp className="w-4 h-4" />
              <span>오늘 하면 대박 나는 행동 (DOs)</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {fortune.dos.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-1.5">
                  <span className="text-emerald-400">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-rose-950/20 border border-rose-500/30 space-y-2">
            <div className="text-xs font-bold text-rose-400 flex items-center space-x-1.5">
              <ThumbsDown className="w-4 h-4" />
              <span>오늘 삼가야 할 행동 (DON'Ts)</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-300">
              {fortune.donts.map((item, idx) => (
                <li key={idx} className="flex items-start space-x-1.5">
                  <span className="text-rose-400">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

      </div>

    </div>
  );
}
