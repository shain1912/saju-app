import React, { useState } from 'react';
import { Calendar, Clock, User, Sparkles, Wand2, HelpCircle } from 'lucide-react';

export default function SajuForm({ onSubmit, initialData }) {
  const [formData, setFormData] = useState(
    initialData || {
      name: '',
      gender: 'female',
      year: '1995',
      month: '5',
      day: '20',
      hour: '14',
      minute: '30',
      isLunar: false,
      isLeapMonth: false,
      unknownTime: false
    }
  );

  const years = Array.from({ length: 97 }, (_, i) => 2026 - i); // 1930 ~ 2026
  const months = Array.from({ length: 12 }, (_, i) => i + 1);
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const hours = Array.from({ length: 24 }, (_, i) => i);

  const presets = [
    {
      label: '🌟 95년생 럭키 여성 (을해년 생)',
      data: { name: '지은', gender: 'female', year: '1995', month: '5', day: '20', hour: '14', minute: '30', isLunar: false, unknownTime: false }
    },
    {
      label: '🔥 88년생 사업가 남성 (무진년 생)',
      data: { name: '현우', gender: 'male', year: '1988', month: '10', day: '15', hour: '9', minute: '0', isLunar: false, unknownTime: false }
    },
    {
      label: '🍀 2000년생 밀레니엄 샘플',
      data: { name: '민서', gender: 'female', year: '2000', month: '3', day: '8', hour: '21', minute: '15', isLunar: false, unknownTime: false }
    }
  ];

  const handleChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const applyPreset = (presetData) => {
    setFormData((prev) => ({ ...prev, ...presetData }));
    onSubmit({ ...formData, ...presetData });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="bg-slate-900/80 backdrop-blur-xl border border-amber-500/20 rounded-3xl p-6 sm:p-8 shadow-2xl shadow-black/60">
      
      {/* Preset Quick Selectors */}
      <div className="mb-6 pb-6 border-b border-slate-800/80">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2 text-xs font-semibold text-amber-400 tracking-wider uppercase">
            <Wand2 className="w-4 h-4" />
            <span>빠른 원클릭 테스트 샘플</span>
          </div>
          <span className="text-xs text-slate-400">클릭 시 즉시 사주가 생성됩니다</span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {presets.map((preset, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => applyPreset(preset.data)}
              className="text-left px-3.5 py-2.5 rounded-xl bg-slate-950/60 border border-slate-800 hover:border-amber-500/50 text-slate-300 hover:text-amber-300 text-xs font-medium transition-all group flex items-center justify-between"
            >
              <span>{preset.label}</span>
              <Sparkles className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 text-amber-400 transition-opacity" />
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        
        {/* Row 1: Name & Gender */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2 flex items-center space-x-1.5">
              <User className="w-3.5 h-3.5 text-amber-400" />
              <span>이름 (선택 사항)</span>
            </label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => handleChange('name', e.target.value)}
              placeholder="예: 김천명"
              className="w-full bg-slate-950/80 border border-slate-800 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 rounded-xl px-4 py-3 text-slate-100 text-sm placeholder-slate-600 transition-all outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-300 mb-2">성별</label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleChange('gender', 'female')}
                className={`py-3 px-4 rounded-xl text-sm font-medium transition-all border ${
                  formData.gender === 'female'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:bg-slate-900'
                }`}
              >
                여성 (陰)
              </button>
              <button
                type="button"
                onClick={() => handleChange('gender', 'male')}
                className={`py-3 px-4 rounded-xl text-sm font-medium transition-all border ${
                  formData.gender === 'male'
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/60 shadow-lg shadow-amber-500/10'
                    : 'bg-slate-950/60 text-slate-400 border-slate-800 hover:bg-slate-900'
                }`}
              >
                남성 (陽)
              </button>
            </div>
          </div>
        </div>

        {/* Row 2: Solar / Lunar Toggle */}
        <div>
          <label className="block text-xs font-medium text-slate-300 mb-2 flex items-center space-x-1.5">
            <Calendar className="w-3.5 h-3.5 text-amber-400" />
            <span>양력 / 음력 구분</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleChange('isLunar', false)}
              className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all border ${
                !formData.isLunar
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/60'
                  : 'bg-slate-950/60 text-slate-400 border-slate-800'
              }`}
            >
              양력 (Solar)
            </button>
            <button
              type="button"
              onClick={() => {
                handleChange('isLunar', true);
                handleChange('isLeapMonth', false);
              }}
              className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all border ${
                formData.isLunar && !formData.isLeapMonth
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/60'
                  : 'bg-slate-950/60 text-slate-400 border-slate-800'
              }`}
            >
              음력 (Lunar)
            </button>
            <button
              type="button"
              onClick={() => {
                handleChange('isLunar', true);
                handleChange('isLeapMonth', true);
              }}
              className={`py-2.5 px-3 rounded-xl text-xs font-medium transition-all border ${
                formData.isLunar && formData.isLeapMonth
                  ? 'bg-amber-500/20 text-amber-300 border-amber-500/60'
                  : 'bg-slate-950/60 text-slate-400 border-slate-800'
              }`}
            >
              음력 윤달
            </button>
          </div>
        </div>

        {/* Row 3: Birth Year / Month / Day */}
        <div className="grid grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">년도</label>
            <select
              value={formData.year}
              onChange={(e) => handleChange('year', e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-3 text-slate-100 text-sm outline-none cursor-pointer"
            >
              {years.map((y) => (
                <option key={y} value={y} className="bg-slate-900 text-slate-100">
                  {y}년
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">월</label>
            <select
              value={formData.month}
              onChange={(e) => handleChange('month', e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-3 text-slate-100 text-sm outline-none cursor-pointer"
            >
              {months.map((m) => (
                <option key={m} value={m} className="bg-slate-900 text-slate-100">
                  {m}월
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-400 mb-1.5">일</label>
            <select
              value={formData.day}
              onChange={(e) => handleChange('day', e.target.value)}
              className="w-full bg-slate-950/80 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-3 text-slate-100 text-sm outline-none cursor-pointer"
            >
              {days.map((d) => (
                <option key={d} value={d} className="bg-slate-900 text-slate-100">
                  {d}일
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Row 4: Birth Time */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="text-xs font-medium text-slate-300 flex items-center space-x-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-400" />
              <span>태어난 시간</span>
            </label>
            <label className="flex items-center space-x-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.unknownTime}
                onChange={(e) => handleChange('unknownTime', e.target.checked)}
                className="rounded border-slate-800 bg-slate-950 text-amber-500 focus:ring-amber-500"
              />
              <span className="text-xs text-slate-400">시간 모름</span>
            </label>
          </div>

          {!formData.unknownTime && (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <select
                  value={formData.hour}
                  onChange={(e) => handleChange('hour', e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-3 text-slate-100 text-sm outline-none cursor-pointer"
                >
                  {hours.map((h) => (
                    <option key={h} value={h} className="bg-slate-900 text-slate-100">
                      {h < 10 ? `0${h}` : h}시 ({h}시 ~ {h + 1}시)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <select
                  value={formData.minute}
                  onChange={(e) => handleChange('minute', e.target.value)}
                  className="w-full bg-slate-950/80 border border-slate-800 focus:border-amber-500 rounded-xl px-3 py-3 text-slate-100 text-sm outline-none cursor-pointer"
                >
                  <option value="0">00분</option>
                  <option value="15">15분</option>
                  <option value="30">30분</option>
                  <option value="45">45분</option>
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold text-base shadow-xl shadow-amber-500/25 border border-amber-300/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center space-x-2"
        >
          <Sparkles className="w-5 h-5 fill-slate-950" />
          <span>🔮 나만의 사주팔자 정밀 분석하기</span>
        </button>

      </form>
    </div>
  );
}
