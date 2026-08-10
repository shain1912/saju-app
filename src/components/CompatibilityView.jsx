import React, { useState } from 'react';
import { Heart, Sparkles, User, Wand2, ShieldCheck, Flame, Scale, CheckCircle } from 'lucide-react';
import { calculateCompatibility } from '../utils/compatibilityEngine';

export default function CompatibilityView() {
  const [person1, setPerson1] = useState({
    name: '지은',
    gender: 'female',
    year: '1995',
    month: '5',
    day: '20',
    hour: '14',
    minute: '30',
    isLunar: false
  });

  const [person2, setPerson2] = useState({
    name: '현우',
    gender: 'male',
    year: '1988',
    month: '10',
    day: '15',
    hour: '9',
    minute: '0',
    isLunar: false
  });

  const [result, setResult] = useState(null);

  const years = Array.from({ length: 97 }, (_, i) => 2026 - i);
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);

  const handleAnalyze = (e) => {
    if (e) e.preventDefault();
    const res = calculateCompatibility(person1, person2);
    setResult(res);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-rose-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-rose-600 to-pink-500 flex items-center justify-center shadow-lg shadow-rose-500/30">
            <Heart className="w-7 h-7 text-slate-950 fill-slate-950 animate-bounce" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-rose-300 font-serif">
              궁합(宮合) 정밀 비교분석
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              두 사람의 태어난 일간(日干)과 오행(五行) 상생 관계를 바탕으로 한 천생연분 케미 지수
            </p>
          </div>
        </div>
      </div>

      {/* Input Form for Person 1 & Person 2 */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl">
        <form onSubmit={handleAnalyze} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Person 1 Input Box */}
            <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-4">
              <div className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center space-x-1.5">
                <User className="w-4 h-4" />
                <span>첫 번째 사람 (본인)</span>
              </div>

              <div>
                <input
                  type="text"
                  value={person1.name}
                  onChange={(e) => setPerson1({ ...person1, name: e.target.value })}
                  placeholder="이름 (예: 지은)"
                  className="w-full bg-slate-900 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-slate-100 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <select
                  value={person1.year}
                  onChange={(e) => setPerson1({ ...person1, year: e.target.value })}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-100 outline-none"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>{y}년</option>
                  ))}
                </select>
                <select
                  value={person1.month}
                  onChange={(e) => setPerson1({ ...person1, month: e.target.value })}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-100 outline-none"
                >
                  {months.map((m) => (
                    <option key={m} value={m}>{m}월</option>
                  ))}
                </select>
                <select
                  value={person1.day}
                  onChange={(e) => setPerson1({ ...person1, day: e.target.value })}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-100 outline-none"
                >
                  {days.map((d) => (
                    <option key={d} value={d}>{d}일</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Person 2 Input Box */}
            <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-4">
              <div className="text-xs font-bold text-rose-400 uppercase tracking-wider flex items-center space-x-1.5">
                <User className="w-4 h-4" />
                <span>두 번째 사람 (상대방)</span>
              </div>

              <div>
                <input
                  type="text"
                  value={person2.name}
                  onChange={(e) => setPerson2({ ...person2, name: e.target.value })}
                  placeholder="이름 (예: 현우)"
                  className="w-full bg-slate-900 border border-slate-800 focus:border-rose-500 rounded-xl px-3.5 py-2.5 text-slate-100 text-sm outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                <select
                  value={person2.year}
                  onChange={(e) => setPerson2({ ...person2, year: e.target.value })}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-100 outline-none"
                >
                  {years.map((y) => (
                    <option key={y} value={y}>{y}년</option>
                  ))}
                </select>
                <select
                  value={person2.month}
                  onChange={(e) => setPerson2({ ...person2, month: e.target.value })}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-100 outline-none"
                >
                  {months.map((m) => (
                    <option key={m} value={m}>{m}월</option>
                  ))}
                </select>
                <select
                  value={person2.day}
                  onChange={(e) => setPerson2({ ...person2, day: e.target.value })}
                  className="bg-slate-900 border border-slate-800 rounded-xl px-2 py-2 text-xs text-slate-100 outline-none"
                >
                  {days.map((d) => (
                    <option key={d} value={d}>{d}일</option>
                  ))}
                </select>
              </div>
            </div>

          </div>

          <button
            type="submit"
            className="w-full py-4 rounded-2xl bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 hover:from-rose-400 hover:to-pink-400 text-slate-950 font-bold text-base shadow-xl shadow-rose-500/25 border border-rose-300/40 transition-all flex items-center justify-center space-x-2"
          >
            <Heart className="w-5 h-5 fill-slate-950" />
            <span>💕 두 사람의 궁합 지수 분석하기</span>
          </button>
        </form>
      </div>

      {/* Compatibility Result Section */}
      {result && (
        <div className="space-y-6 animate-fadeIn">
          
          {/* Main Score Banner */}
          <div className="bg-gradient-to-r from-rose-950 via-slate-900 to-slate-950 border border-rose-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl text-center relative overflow-hidden">
            <div className="text-xs text-rose-300 font-semibold uppercase tracking-wider mb-2">
              궁합 종합 조화도 지수
            </div>

            <div className="text-5xl sm:text-6xl font-black font-mono text-transparent bg-clip-text bg-gradient-to-r from-rose-300 via-pink-400 to-amber-300 my-2">
              {result.score}<span className="text-2xl font-normal text-slate-400">점</span>
            </div>

            <p className="text-sm text-slate-200 max-w-xl mx-auto mt-2 leading-relaxed">
              {result.elementHarmonyText}
            </p>

            {result.specialCombo && (
              <div className="mt-4 inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-bold">
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>★ {result.specialCombo}</span>
              </div>
            )}
          </div>

          {/* Chemistry Metrics Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {Object.keys(result.chemistry).map((key) => {
              const item = result.chemistry[key];
              return (
                <div key={key} className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">{item.title}</span>
                    <span className="font-mono font-bold text-rose-400">{item.score}점</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden border border-slate-800">
                    <div
                      className="bg-gradient-to-r from-rose-500 to-amber-400 h-full transition-all duration-500"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed pt-1">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Practical Advice */}
          <div className="p-6 rounded-3xl bg-slate-900/80 border border-amber-500/20 space-y-3">
            <h4 className="text-sm font-bold text-amber-300 font-serif flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-amber-400" />
              <span>백년해로를 위한 명리학 조언</span>
            </h4>
            <ul className="space-y-2 text-xs text-slate-300">
              {result.advice.map((adv, aIdx) => (
                <li key={aIdx} className="flex items-start space-x-2">
                  <span className="text-amber-400">•</span>
                  <span>{adv}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>
      )}

    </div>
  );
}
