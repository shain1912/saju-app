import React, { useState, useRef } from 'react';
import confetti from 'canvas-confetti';
import html2canvas from 'html2canvas';
import { Download, Sparkles, Wand2, Shield, Heart, Bookmark, Flame } from 'lucide-react';
import { TALISMAN_TYPES } from '../utils/talismanEngine';

export default function TalismanGenerator({ userSajuData }) {
  const [selectedType, setSelectedType] = useState(TALISMAN_TYPES[0]);
  const [userName, setUserName] = useState(userSajuData ? userSajuData.userInfo.name : '김천명');
  const [wishText, setWishText] = useState('2026년 대박 행운과 무병장수 부귀영화 성취');
  const [isGenerating, setIsGenerating] = useState(false);
  const amuletRef = useRef(null);

  const handleDownload = async () => {
    if (!amuletRef.current) return;
    setIsGenerating(true);

    try {
      const canvas = await html2canvas(amuletRef.current, {
        scale: 2,
        backgroundColor: '#07080c',
        useCORS: true
      });
      const dataUrl = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.download = `천명부적_${selectedType.id}_${userName}.png`;
      link.href = dataUrl;
      link.click();

      confetti({
        particleCount: 80,
        spread: 70,
        colors: ['#F59E0B', '#EF4444', '#10B981', '#3B82F6']
      });
    } catch (err) {
      console.error(err);
      alert('부적 이미지 저장 중 오류가 발생했습니다.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-amber-950 via-slate-900 to-slate-950 border border-amber-500/30 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-yellow-300 flex items-center justify-center shadow-lg shadow-amber-500/30">
            <Bookmark className="w-7 h-7 text-slate-950 fill-slate-950" />
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-amber-300 font-serif">
              나만의 디지털 힐링 부적 (萬福 符籍)
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              전통 붉은 주사(朱砂) 문양과 황금빛 염원을 담아 만드는 커스텀 디지털 액막이 부적
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Controls Column */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 shadow-2xl space-y-5">
            <h3 className="text-sm font-bold text-slate-200 font-serif flex items-center space-x-2">
              <Wand2 className="w-4 h-4 text-amber-400" />
              <span>부적 옵션 선택</span>
            </h3>

            {/* Amulet Selector */}
            <div className="space-y-2">
              <label className="text-xs text-slate-400 block font-medium">부적 종류 선택</label>
              <div className="grid grid-cols-1 gap-2">
                {TALISMAN_TYPES.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setSelectedType(t)}
                    className={`text-left p-3 rounded-xl border transition-all text-xs font-medium flex items-center justify-between ${
                      selectedType.id === t.id
                        ? 'bg-amber-500/20 border-amber-500 text-amber-300 shadow-md'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="text-base">{t.symbol}</span>
                      <div>
                        <div className="font-bold text-slate-200">{t.name}</div>
                        <div className="text-[10px] text-slate-400">{t.category}</div>
                      </div>
                    </div>
                    {selectedType.id === t.id && (
                      <Sparkles className="w-4 h-4 text-amber-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label className="text-xs text-slate-400 block font-medium mb-1.5">소원 주인 이름</label>
              <input
                type="text"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-slate-100 text-xs outline-none"
              />
            </div>

            {/* Wish Text Input */}
            <div>
              <label className="text-xs text-slate-400 block font-medium mb-1.5">기원 메시지 / 소원</label>
              <textarea
                value={wishText}
                rows={2}
                onChange={(e) => setWishText(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-xl px-3.5 py-2.5 text-slate-100 text-xs outline-none resize-none"
              />
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              disabled={isGenerating}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold text-sm shadow-xl shadow-amber-500/20 border border-amber-300/40 transition-all flex items-center justify-center space-x-2"
            >
              <Download className="w-4 h-4 fill-slate-950" />
              <span>{isGenerating ? '부적 생성 중...' : 'HD 부적 카드 다운로드'}</span>
            </button>

          </div>
        </div>

        {/* Right Preview Column */}
        <div className="lg:col-span-7 flex justify-center">
          <div
            ref={amuletRef}
            className="w-full max-w-sm rounded-3xl p-6 bg-slate-950 border-2 border-amber-500/50 shadow-2xl relative overflow-hidden flex flex-col items-center justify-between text-center space-y-6 min-h-[460px]"
            style={{
              backgroundImage: 'radial-gradient(circle at center, rgba(245, 158, 11, 0.15) 0%, rgba(10, 11, 16, 0.95) 75%)'
            }}
          >
            {/* Corner Decorative Ornaments */}
            <div className="absolute top-3 left-3 text-amber-500/40 text-xs font-serif">☯ 萬福</div>
            <div className="absolute top-3 right-3 text-amber-500/40 text-xs font-serif">吉星 ☯</div>
            <div className="absolute bottom-3 left-3 text-amber-500/40 text-xs font-serif">陰陽 卍</div>
            <div className="absolute bottom-3 right-3 text-amber-500/40 text-xs font-serif">卍 乾坤</div>

            {/* Top Seal Stamp */}
            <div className="pt-2">
              <div className="px-4 py-1 rounded-full border border-amber-400/60 bg-amber-500/10 text-amber-300 text-xs font-bold font-serif tracking-widest">
                【 {selectedType.category} 勅令符 】
              </div>
            </div>

            {/* Calligraphic Hanja Rune Centerpiece */}
            <div className="my-auto py-4 space-y-3">
              <div className="text-4xl sm:text-5xl font-black font-serif tracking-widest text-amber-400 drop-shadow-[0_0_20px_rgba(245,158,11,0.6)]">
                {selectedType.hanja}
              </div>
              
              <div className="text-2xl font-serif text-rose-400 tracking-wider font-bold">
                {selectedType.koreanSign}
              </div>

              {/* Glowing Amulet Symbol */}
              <div className="w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500/20 to-rose-500/20 border border-amber-400/40 flex items-center justify-center mx-auto text-3xl shadow-inner shadow-amber-500/30">
                {selectedType.symbol}
              </div>
            </div>

            {/* Wish Text Box */}
            <div className="w-full bg-slate-900/80 border border-amber-500/30 rounded-2xl p-3 text-xs text-slate-200 font-sans space-y-1">
              <div className="text-[10px] text-amber-400 font-bold">
                소원 성취자: {userName}
              </div>
              <div className="text-slate-300 font-medium italic">
                "{wishText}"
              </div>
            </div>

            {/* Footer Watermark */}
            <div className="pb-1 text-[10px] text-slate-400 font-serif tracking-widest">
              萬世曆 四柱 氣運 封印 • 天命 2026
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
