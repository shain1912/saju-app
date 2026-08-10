import React, { useState } from 'react';
import Header from './components/Header';
import SajuForm from './components/SajuForm';
import SajuResultView from './components/SajuResultView';
import CompatibilityView from './components/CompatibilityView';
import DailyFortuneView from './components/DailyFortuneView';
import TalismanGenerator from './components/TalismanGenerator';
import SajuDictionary from './components/SajuDictionary';
import { calculateSaju } from './utils/sajuEngine';
import { Sparkles, Compass, ShieldCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('saju');
  const [sajuResult, setSajuResult] = useState(null);
  const [currentInputData, setCurrentInputData] = useState(null);

  const handleFormSubmit = (formData) => {
    setCurrentInputData(formData);
    const result = calculateSaju(formData);
    setSajuResult(result);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReset = () => {
    setSajuResult(null);
  };

  return (
    <div className="min-h-screen bg-[#07080c] text-slate-100 flex flex-col font-sans selection:bg-amber-500 selection:text-slate-950">
      
      {/* Background Celestial Stars & Cosmic Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-amber-500/5 rounded-full blur-[140px]" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-indigo-500/5 rounded-full blur-[140px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-500/5 rounded-full blur-[160px]" />
      </div>

      {/* Header Bar */}
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 relative z-10">
        
        {/* Tab 1: Saju Analysis */}
        {activeTab === 'saju' && (
          <div>
            {!sajuResult ? (
              <div className="max-w-3xl mx-auto space-y-8 animate-fadeIn">
                
                {/* Hero Title Card */}
                <div className="text-center space-y-3 pt-4 pb-2">
                  <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30 text-xs font-semibold">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    <span>2026 병오년 (丙午年) 정밀 만세력 엔진</span>
                  </div>

                  <h1 className="text-3xl sm:text-5xl font-black text-slate-100 font-serif tracking-tight leading-tight">
                    당신의 태어난 시에 숨겨진<br />
                    <span className="bg-gradient-to-r from-amber-200 via-yellow-400 to-amber-500 bg-clip-text text-transparent">
                      천명(天命)과 인생 대운의 흐름
                    </span>
                  </h1>

                  <p className="text-xs sm:text-sm text-slate-400 max-w-xl mx-auto leading-relaxed">
                    태어난 연·월·일·시의 8글자 오행 밸런스, 십성, 십이운성, 10년 대운과 2026 병오년 신년운세를 명리학에 기반하여 정밀 분석해 드립니다.
                  </p>
                </div>

                <SajuForm onSubmit={handleFormSubmit} initialData={currentInputData} />
              </div>
            ) : (
              <div className="animate-fadeIn">
                <SajuResultView sajuResult={sajuResult} onReset={handleReset} />
              </div>
            )}
          </div>
        )}

        {/* Tab 2: Saju Compatibility */}
        {activeTab === 'compatibility' && (
          <div className="animate-fadeIn">
            <CompatibilityView />
          </div>
        )}

        {/* Tab 3: Daily Fortune */}
        {activeTab === 'daily' && (
          <div className="animate-fadeIn">
            <DailyFortuneView userSajuData={sajuResult} />
          </div>
        )}

        {/* Tab 4: Fortune Talisman */}
        {activeTab === 'talisman' && (
          <div className="animate-fadeIn">
            <TalismanGenerator userSajuData={sajuResult} />
          </div>
        )}

        {/* Tab 5: Saju Dictionary */}
        {activeTab === 'dictionary' && (
          <div className="animate-fadeIn">
            <SajuDictionary />
          </div>
        )}

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950/90 py-8 text-center text-xs text-slate-500 relative z-10">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <div className="flex items-center justify-center space-x-2 text-amber-400 font-serif font-bold">
            <span>천명 사주 · 萬世曆 四柱八字 命理學</span>
          </div>
          <p>© 2026 Celestial Saju Analysis Platform. All rights reserved.</p>
          <p className="text-[11px] text-slate-600">본 운세 결과는 정통 명리학에 기반한 조언이며 자아 성찰과 삶의 지혜를 다지는 데 참고하시기 바랍니다.</p>
        </div>
      </footer>

    </div>
  );
}
