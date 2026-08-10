import { Solar } from 'lunar-javascript';
import { ELEMENTS, STEMS, BRANCHES } from './sajuConstants';

/**
 * 오늘의 운세 계산 엔진
 */
export function getDailyFortune(userSajuData, targetDate = new Date()) {
  const year = targetDate.getFullYear();
  const month = targetDate.getMonth() + 1;
  const day = targetDate.getDate();

  const solar = Solar.fromYmdHms(year, month, day, 12, 0, 0);
  const lunar = solar.getLunar();
  const eightChar = lunar.getEightChar();

  const todayGanZhi = eightChar.getDay(); // e.g. "甲子"
  const todayGan = eightChar.getDayGan();
  const todayZhi = eightChar.getDayZhi();

  const todayStemInfo = STEMS[todayGan] || STEMS['甲'];
  const todayBranchInfo = BRANCHES[todayZhi] || BRANCHES['子'];

  // 날짜 기반 해시 생성으로 당일 고정 무작위성 보장
  const seed = (year * 10000 + month * 100 + day) + (userSajuData ? userSajuData.dayStemInfo.name.length : 7);
  const pseudoRandom = (n) => Math.abs(Math.sin(seed + n) * 10000) % 1;

  const score = Math.floor(75 + pseudoRandom(1) * 24); // 75 ~ 99
  
  const colors = [
    { name: '에메랄드 그린', hex: '#10B981', elem: '목' },
    { name: '크림슨 로즈', hex: '#EF4444', elem: '화' },
    { name: '황금빛 엠버', hex: '#F59E0B', elem: '토' },
    { name: '플래티넘 실버', hex: '#94A3B8', elem: '금' },
    { name: '딥 사파이어 블루', hex: '#3B82F6', elem: '수' },
    { name: '바이올렛 퍼플', hex: '#8B5CF6', elem: '특수' }
  ];

  const luckyColor = colors[Math.floor(pseudoRandom(2) * colors.length)];
  const luckyNumber = Math.floor(1 + pseudoRandom(3) * 9);
  const directions = ['동쪽', '서쪽', '남쪽', '북쪽', '남동쪽', '북서쪽'];
  const luckyDirection = directions[Math.floor(pseudoRandom(4) * directions.length)];
  
  const timeWindows = ['오전 09:00 ~ 11:00', '오후 13:00 ~ 15:00', '오후 15:00 ~ 17:00', '저녁 19:00 ~ 21:00'];
  const luckyTime = timeWindows[Math.floor(pseudoRandom(5) * timeWindows.length)];

  return {
    dateStr: `${year}년 ${month}월 ${day}일 (${todayGanZhi}일)`,
    todayGanZhi,
    todayStemInfo,
    todayBranchInfo,
    score,
    luckyColor,
    luckyNumber,
    luckyDirection,
    luckyTime,
    summary: `오늘 일진은 [${todayStemInfo.name}]의 생기 넘치는 에너지가 가득한 날입니다. 망설였던 일에 차분하게 도전하면 기대 이상의 기쁨이 따릅니다.`,
    metrics: {
      wealth: Math.floor(70 + pseudoRandom(6) * 28),
      love: Math.floor(72 + pseudoRandom(7) * 26),
      work: Math.floor(75 + pseudoRandom(8) * 24),
      health: Math.floor(78 + pseudoRandom(9) * 21),
    },
    dos: [
      '아침 일찍 시원한 물 한 잔 마시고 심호흡하기',
      '새로운 아이디어가 떠오르면 즉시 메모 남기기',
      `행운의 색상인 ${luckyColor.name} 아이템 챙기기`
    ],
    donts: [
      '충동적인 소비나 감정적인 언쟁 피하기',
      '너무 늦은 밤 과식 및 야식 피하기'
    ]
  };
}
