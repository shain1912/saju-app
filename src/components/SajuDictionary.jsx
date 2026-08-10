import React, { useState } from 'react';
import { BookOpen, Search, Sparkles } from 'lucide-react';
import { STEMS, BRANCHES, ELEMENTS, SHI_SHEN_MAP, DI_SHI_MAP, SHIN_SAL_RULES } from '../utils/sajuConstants';

export default function SajuDictionary() {
  const [activeCategory, setActiveCategory] = useState('stems');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'stems', label: '10 천간 (天干)' },
    { id: 'branches', label: '12 지지 (地支)' },
    { id: 'elements', label: '오행 (五行)' },
    { id: 'shishen', label: '십성 (十星)' },
    { id: 'dishi', label: '십이운성 (12運星)' },
    { id: 'shinsal', label: '주요 신살 (神殺)' },
  ];

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-500/20 flex items-center justify-center border border-amber-500/40">
            <BookOpen className="w-7 h-7 text-amber-400" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-amber-300 font-serif">
              만세력 & 명리학 용어 사전
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              초보자도 알기 쉽게 풀어쓴 사주팔자 천간, 지지, 오행, 십성 및 신살 가이드
            </p>
          </div>
        </div>
      </div>

      {/* Category Tabs & Search Bar */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 shadow-2xl space-y-6">
        
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex overflow-x-auto space-x-2 w-full sm:w-auto no-scrollbar">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-inner'
                    : 'bg-slate-950/60 text-slate-400 border border-slate-800 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64 shrink-0">
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="용어 검색..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-100 outline-none"
            />
          </div>
        </div>

        {/* Content Display Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-800">
          
          {activeCategory === 'stems' &&
            Object.keys(STEMS)
              .filter((k) => STEMS[k].name.includes(searchQuery) || STEMS[k].hanja.includes(searchQuery) || STEMS[k].nature.includes(searchQuery))
              .map((key) => {
                const item = STEMS[key];
                return (
                  <div key={key} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-serif font-bold text-amber-300">{item.hanja}</span>
                      <span className="text-sm font-bold text-slate-100">{item.name} ({item.yinYang} {item.element})</span>
                    </div>
                    <div className="text-xs text-amber-400 font-medium">{item.nature}</div>
                    <p className="text-xs text-slate-400 pt-1">{item.desc}</p>
                  </div>
                );
              })}

          {activeCategory === 'branches' &&
            Object.keys(BRANCHES)
              .filter((k) => BRANCHES[k].korean.includes(searchQuery) || BRANCHES[k].animal.includes(searchQuery))
              .map((key) => {
                const item = BRANCHES[key];
                return (
                  <div key={key} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl font-serif font-bold text-amber-300">{item.hanja}</span>
                      <span className="text-sm font-bold text-slate-100">{item.korean} ({item.animal}띠)</span>
                    </div>
                    <div className="text-xs text-amber-400 font-medium">{item.hour} · {item.season}</div>
                  </div>
                );
              })}

          {activeCategory === 'elements' &&
            Object.keys(ELEMENTS)
              .filter((k) => ELEMENTS[k].korean.includes(searchQuery))
              .map((key) => {
                const item = ELEMENTS[key];
                return (
                  <div key={key} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-2xl">{item.symbol}</span>
                      <span className="text-sm font-bold text-slate-100">{item.korean} ({item.hanja})</span>
                    </div>
                    <p className="text-xs text-slate-400">자질: {item.traits.join(', ')}</p>
                    <p className="text-xs text-slate-400">행운 아이템: {item.luckyItems}</p>
                  </div>
                );
              })}

          {activeCategory === 'shishen' &&
            Object.keys(SHI_SHEN_MAP)
              .filter((k) => SHI_SHEN_MAP[k].name.includes(searchQuery))
              .map((key) => {
                const item = SHI_SHEN_MAP[key];
                return (
                  <div key={key} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-amber-300">{item.name}</span>
                      <span className="text-xs text-slate-400">({item.category})</span>
                    </div>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </div>
                );
              })}

          {activeCategory === 'dishi' &&
            Object.keys(DI_SHI_MAP)
              .filter((k) => DI_SHI_MAP[k].name.includes(searchQuery))
              .map((key) => {
                const item = DI_SHI_MAP[key];
                return (
                  <div key={key} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-bold text-amber-300">{item.name}</span>
                      <span className="text-xs text-slate-400">[{item.stage}] - 에너지: {item.energy}</span>
                    </div>
                    <p className="text-xs text-slate-400">{item.desc}</p>
                  </div>
                );
              })}

          {activeCategory === 'shinsal' &&
            SHIN_SAL_RULES
              .filter((s) => s.name.includes(searchQuery) || s.desc.includes(searchQuery))
              .map((item, idx) => (
                <div key={idx} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-1">
                  <span className={`text-xs px-2 py-0.5 rounded border ${item.badge}`}>
                    {item.name}
                  </span>
                  <p className="text-xs text-slate-300 pt-1 leading-relaxed">{item.desc}</p>
                </div>
              ))}

        </div>

      </div>

    </div>
  );
}
