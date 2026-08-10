import React, { useState } from 'react';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';
import {
  Sparkles, Download, Share2, Award, BookOpen, Heart, Briefcase, Activity, Compass, RefreshCw
} from 'lucide-react';
import SajuChartGrid from './SajuChartGrid';
import FiveElementsBar from './FiveElementsBar';
import DaewoonTimeline from './DaewoonTimeline';
import YearlyFortune2026 from './YearlyFortune2026';

export default function SajuResultView({ sajuResult, onReset }) {
  const [activeReportTab, setActiveReportTab] = useState('overall');
  const [isExporting, setIsExporting] = useState(false);

  const { userInfo, dayStemInfo, pillars, elementsScore, yongShinInfo, daewoonList, yearlyFortune2026, reports } = sajuResult;

  const reportTabs = [
    { id: 'overall', label: '🌟 종합 총운', icon: Compass, data: reports.overall },
    { id: 'wealth', label: '💰 재물 & 부의 운', icon: Award, data: reports.wealth },
    { id: 'love', label: '❤️ 연애 & 인연운', icon: Heart, data: reports.love },
    { id: 'career', label: '💼 직업 & 성공운', icon: Briefcase, data: reports.career },
    { id: 'health', label: '🩺 건강 & 힐링 팁', icon: Activity, data: reports.health },
  ];

  const handleShare = () => {
    confetti({ particleCount: 70, spread: 60, origin: { y: 0.6 } });
    if (navigator.share) {
      navigator.share({
        title: `${userInfo.name}님의 천명 사주 리포트`,
        text: `[천명 사주] ${dayStemInfo.name} (${dayStemInfo.nature}) 2026 병오년 신년운세 분석`,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('사주 리포트 공유 링크가 클립보드에 복사되었습니다! 친구들에게 자랑해보세요.');
    }
  };

  const handleExportImage = async () => {
    setIsExporting(true);
    const element = document.getElementById('saju-report-area');
    if (!element) return;

    try {
      const canvas = await html2canvas(element, {
        scale: 2,
        backgroundColor: '#090a0f',
        useCORS: true
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `천명사주_${userInfo.name || '리포트'}_2026.png`;
      link.href = dataUrl;
      link.click();
      confetti({ particleCount: 100, spread: 80 });
    } catch (err) {
      console.error(err);
      alert('이미지 생성 중 오류가 발생했습니다.');
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div id="saju-report-area" className="space-y-8 pb-12">
      
      {/* Top Banner Card: User Destiny Profile */}
      <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <span className="text-xs px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 font-semibold">
                四柱八字 命理學 分析
              </span>
              <span className="text-xs text-slate-400 font-sans">
                {userInfo.zodiac}띠 · {userInfo.constellation}
              </span>
            </div>
            
            <h2 className="text-2xl sm:text-3xl font-black text-slate-100 font-serif tracking-tight flex items-center space-x-3">
              <span>{userInfo.name}님의 사주 천명(天命)</span>
            </h2>
            
            <p className="text-sm text-amber-300 font-medium mt-2">
              [일간: {dayStemInfo.name}] {dayStemInfo.nature} - {dayStemInfo.desc}
            </p>

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400 mt-3 font-mono">
              <span>양력: {userInfo.solarDate}</span>
              <span>•</span>
              <span>음력: {userInfo.lunarDate}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2.5 w-full md:w-auto shrink-0">
            <button
              onClick={onReset}
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-700 hover:border-slate-500 text-slate-300 text-xs font-semibold flex items-center space-x-1.5 transition-all"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>새 사주 입력</span>
            </button>

            <button
              onClick={handleShare}
              className="px-4 py-2.5 rounded-xl bg-slate-900 border border-amber-500/40 text-amber-300 hover:bg-slate-800 text-xs font-semibold flex items-center space-x-1.5 transition-all"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>리포트 공유</span>
            </button>

            <button
              onClick={handleExportImage}
              disabled={isExporting}
              className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 font-bold text-xs flex items-center space-x-1.5 shadow-lg shadow-amber-500/20 border border-amber-300/40 hover:from-amber-400 hover:to-yellow-400 transition-all"
            >
              <Download className="w-3.5 h-3.5 fill-slate-950" />
              <span>{isExporting ? '이미지 생성 중...' : 'HD 이미지 저장'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Grid Component 1: 4 Pillars Table */}
      <SajuChartGrid pillars={pillars} />

      {/* Grid Component 2: Five Elements Balance */}
      <FiveElementsBar elementsScore={elementsScore} yongShinInfo={yongShinInfo} />

      {/* Grid Component 3: 2026 Red Fire Horse Yearly Fortune */}
      <YearlyFortune2026 yearlyFortune={yearlyFortune2026} />

      {/* Grid Component 4: 10-Year Daewoon Timeline */}
      <DaewoonTimeline daewoonList={daewoonList} />

      {/* Categorized Reports Tabs & Content */}
      <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/60">
        
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800">
          <div>
            <h3 className="text-lg font-bold text-amber-300 font-serif flex items-center space-x-2">
              <span>카테고리별 정밀 사주 리포트</span>
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              종합, 재물, 연애, 직업, 건강 카테고리별 전문 명리학적 해설
            </p>
          </div>
        </div>

        {/* Tabs Bar */}
        <div className="flex overflow-x-auto space-x-2 pb-3 mb-6 no-scrollbar border-b border-slate-800/80">
          {reportTabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeReportTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveReportTab(tab.id)}
                className={`flex items-center space-x-2 px-4 py-2.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-amber-500/20 to-yellow-500/20 text-amber-300 border border-amber-500/50 shadow-inner shadow-amber-500/20'
                    : 'text-slate-400 bg-slate-950/60 border border-slate-800 hover:text-slate-200'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-amber-400' : 'text-slate-500'}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Card */}
        {(() => {
          const currentTab = reportTabs.find((t) => t.id === activeReportTab) || reportTabs[0];
          const data = currentTab.data;

          return (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/30">
                    {data.badge}
                  </span>
                  <h4 className="text-xl font-bold text-slate-100 mt-2 font-serif">
                    {data.title}
                  </h4>
                  <p className="text-xs text-slate-400 mt-1">{data.subtitle}</p>
                </div>
              </div>

              <div className="space-y-3 pt-4 border-t border-slate-800/80">
                {data.content.map((paragraph, pIdx) => (
                  <div key={pIdx} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800/80 text-xs sm:text-sm text-slate-300 leading-relaxed">
                    {paragraph}
                  </div>
                ))}
              </div>
            </div>
          );
        })()}

      </div>

    </div>
  );
}
