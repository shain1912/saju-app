import { Solar, Lunar } from 'lunar-javascript';
import {
  ELEMENTS,
  STEMS,
  BRANCHES,
  SHI_SHEN_MAP,
  DI_SHI_MAP,
  SHIN_SAL_RULES
} from './sajuConstants.js';

/**
 * 사주팔자 정밀 계산 및 종합 해석 엔진
 */
export function calculateSaju({ name, gender, year, month, day, hour = 12, minute = 0, unknownTime = false, isLunar = false, isLeapMonth = false }) {
  const safeYear = parseInt(year || 1995, 10);
  const safeMonth = parseInt(month || 5, 10);
  const safeDay = parseInt(day || 20, 10);
  const safeHour = unknownTime || isNaN(parseInt(hour, 10)) ? 12 : parseInt(hour, 10);
  const safeMinute = unknownTime || isNaN(parseInt(minute, 10)) ? 0 : parseInt(minute, 10);

  let solar;
  
  if (isLunar) {
    // 음력 -> 양력 변환
    const lunar = Lunar.fromYmdHms(
      safeYear,
      safeMonth,
      safeDay,
      safeHour,
      safeMinute,
      0
    );
    solar = lunar.getSolar();
  } else {
    solar = Solar.fromYmdHms(
      safeYear,
      safeMonth,
      safeDay,
      safeHour,
      safeMinute,
      0
    );
  }

  const lunar = solar.getLunar();
  const eightChar = lunar.getEightChar();

  // 천간/지지 가져오기
  const yearGan = eightChar.getYearGan();
  const yearZhi = eightChar.getYearZhi();
  const monthGan = eightChar.getMonthGan();
  const monthZhi = eightChar.getMonthZhi();
  const dayGan = eightChar.getDayGan();
  const dayZhi = eightChar.getDayZhi();
  const timeGan = eightChar.getTimeGan();
  const timeZhi = eightChar.getTimeZhi();

  // 기둥별 성분 파악
  const dayStemInfo = STEMS[dayGan] || STEMS['甲'];

  const pillars = [
    buildPillar('연주 (태어난 해)', yearGan, yearZhi, eightChar.getYearShiShenGan(), eightChar.getYearDiShi(), dayGan, yearZhi, dayZhi),
    buildPillar('월주 (태어난 달)', monthGan, monthZhi, eightChar.getMonthShiShenGan(), eightChar.getMonthDiShi(), dayGan, yearZhi, dayZhi),
    buildPillar('일주 (태어난 날)', dayGan, dayZhi, '본인(日主)', eightChar.getDayDiShi(), dayGan, yearZhi, dayZhi, true),
    buildPillar('시주 (태어난 시)', timeGan, timeZhi, eightChar.getTimeShiShenGan(), eightChar.getTimeDiShi(), dayGan, yearZhi, dayZhi)
  ];

  // 오행 비율 계산
  const elementsScore = calculateElementsScore(pillars);

  // 용신 / 희신 판단
  const yongShinInfo = determineYongShin(dayStemInfo, elementsScore);

  // 대운 계산
  const genderNum = gender === 'male' ? 1 : 0;
  const yun = eightChar.getYun(genderNum);
  const daYunRaw = yun.getDaYun();
  const currentYear = new Date().getFullYear();
  const userAge = currentYear - safeYear + 1; // 한국 나이 기준

  const daewoonList = daYunRaw.slice(1, 10).map((dy) => {
    const startAge = dy.getStartAge();
    const endAge = dy.getEndAge();
    const ganZhi = dy.getGanZhi(); // e.g. "庚辰"
    const gan = ganZhi ? ganZhi.charAt(0) : '';
    const zhi = ganZhi ? ganZhi.charAt(1) : '';
    const stemInfo = STEMS[gan];
    const branchInfo = BRANCHES[zhi];

    return {
      startAge,
      endAge,
      startYear: dy.getStartYear(),
      ganZhi,
      gan,
      zhi,
      stemInfo,
      branchInfo,
      isCurrent: userAge >= startAge && userAge <= endAge
    };
  });

  // 2026 병오년 신년운세 분석
  const yearlyFortune2026 = analyze2026Fortune(dayStemInfo, elementsScore);

  // 카테고리별 종합 해석 리포트 생성
  const reports = generateCategoryReports({
    name,
    gender,
    dayStemInfo,
    elementsScore,
    pillars,
    yongShinInfo
  });

  const isLeap = lunar.getMonth() < 0;

  return {
    userInfo: {
      name: name || '사용자',
      gender: gender === 'male' ? '남성' : '여성',
      solarDate: `${solar.getYear()}년 ${solar.getMonth()}월 ${solar.getDay()}일 ${unknownTime ? '시간미상' : safeHour + '시 ' + safeMinute + '분'}`,
      lunarDate: `${lunar.getYear()}년 ${Math.abs(lunar.getMonth())}월 ${lunar.getDay()}일 (${isLeap ? '윤달' : '평달'})`,
      zodiac: BRANCHES[yearZhi]?.animal || '',
      constellation: solar.getXingZuo() + '자리'
    },
    dayStemInfo,
    pillars,
    elementsScore,
    yongShinInfo,
    daewoonList,
    yearlyFortune2026,
    reports
  };
}

function buildPillar(title, gan, zhi, shiShenRaw, diShiRaw, dayGan, yearZhi, dayZhi, isDayPillar = false) {
  const stem = STEMS[gan] || { hanja: gan, korean: '', element: 'earth' };
  const branch = BRANCHES[zhi] || { hanja: zhi, korean: '', animal: '', element: 'earth' };
  
  const shiShen = isDayPillar ? SHI_SHEN_MAP['日主'] : (SHI_SHEN_MAP[shiShenRaw] || { name: shiShenRaw || '비견', category: '성분', desc: '' });
  const diShi = DI_SHI_MAP[diShiRaw] || { name: diShiRaw || '건록', stage: '안정', energy: '보통', desc: '' };

  // 신살 체크
  const shinSals = SHIN_SAL_RULES.filter(rule => rule.check(dayGan, zhi, yearZhi, dayZhi));

  return {
    title,
    gan,
    zhi,
    ganHanja: stem.hanja,
    ganKorean: stem.korean,
    ganElement: stem.element,
    zhiHanja: branch.hanja,
    zhiKorean: branch.korean,
    zhiAnimal: branch.animal,
    zhiElement: branch.element,
    shiShen,
    diShi,
    shinSals
  };
}

function calculateElementsScore(pillars) {
  const counts = { wood: 0, fire: 0, earth: 0, metal: 0, water: 0 };
  
  pillars.forEach(p => {
    if (counts[p.ganElement] !== undefined) counts[p.ganElement] += 1;
    if (counts[p.zhiElement] !== undefined) counts[p.zhiElement] += 1;
  });

  const total = 8;
  const percentages = {};
  let dominantKey = 'wood';
  let dominantScore = -1;
  const missingElements = [];

  Object.keys(counts).forEach(key => {
    percentages[key] = Math.round((counts[key] / total) * 100);
    if (counts[key] > dominantScore) {
      dominantScore = counts[key];
      dominantKey = key;
    }
    if (counts[key] === 0) {
      missingElements.push(ELEMENTS[key]);
    }
  });

  return {
    counts,
    percentages,
    dominant: ELEMENTS[dominantKey],
    missing: missingElements,
    isBalanced: Object.values(counts).every(c => c >= 1 && c <= 3)
  };
}

function determineYongShin(dayStemInfo, elementsScore) {
  // 용신(신강/신약 판단 기준 용신 추천)
  const myElement = dayStemInfo.element;
  const myCount = elementsScore.counts[myElement] || 0;
  
  let yongKey = 'water';
  let huiKey = 'wood';
  let statusText = '';

  if (myCount >= 3) {
    statusText = '신강(身強) 사주: 내 기운이 강하여 에너지를 발산하고 조절해주는 오행이 유리합니다.';
    const subMap = {
      wood: { yong: 'fire', hui: 'metal' },
      fire: { yong: 'earth', hui: 'water' },
      earth: { yong: 'metal', hui: 'wood' },
      metal: { yong: 'water', hui: 'fire' },
      water: { yong: 'wood', hui: 'earth' },
    };
    yongKey = subMap[myElement].yong;
    huiKey = subMap[myElement].hui;
  } else {
    statusText = '신약(身弱) 사주: 내 일간을 생(生)해주고 도와주는 기운을 보완하는 것이 대길합니다.';
    const suppMap = {
      wood: { yong: 'water', hui: 'wood' },
      fire: { yong: 'wood', hui: 'fire' },
      earth: { yong: 'fire', hui: 'earth' },
      metal: { yong: 'earth', hui: 'metal' },
      water: { yong: 'metal', hui: 'water' },
    };
    yongKey = suppMap[myElement].yong;
    huiKey = suppMap[myElement].hui;
  }

  return {
    statusText,
    yongShin: ELEMENTS[yongKey],
    huiShin: ELEMENTS[huiKey],
  };
}

function analyze2026Fortune(dayStemInfo, elementsScore) {
  // 2026년은 병오년 (丙午年) - 뜨거운 붉은 적마(赤馬)의 해
  const stem = dayStemInfo.hanja;
  
  let score = 88;
  let summary = '';
  let highlight = '';
  let actionTip = '';

  switch (stem) {
    case '甲':
    case '乙':
      score = 92;
      summary = '식상(食傷)의 기운이 만개하여 본인의 아이디어와 재능이 시장에서 크게 인정받는 황금기입니다.';
      highlight = '사업 확충, 프로젝트 성공, 인지도 급상승 및 재물적 수확';
      actionTip = '망설이지 말고 준비했던 아이디어를 세상에 발표하세요!';
      break;
    case '丙':
    case '丁':
      score = 84;
      summary = '비겁(比劫)의 힘이 강해져 자신감이 치솟고 자기 주관이 확실해집니다. 경쟁에서 승리하는 해입니다.';
      highlight = '동료와의 협업 성과, 당당한 리더십 발휘, 스카우트 제의';
      actionTip = '과도한 자존심이나 고집으로 인한 성급한 지출만 경계하세요.';
      break;
    case '戊':
    case '己':
      score = 95;
      summary = '인성(印星)의 귀운이 들어와 문서 계약, 자격증 취득, 스승과 은사의 든든한 후원을 받습니다.';
      highlight = '부동산 계약, 학위/자격증 합격, 귀인의 결정적 도움';
      actionTip = '장기적인 계획 수립과 문서 검토에 박차를 가하세요.';
      break;
    case '庚':
    case '辛':
      score = 86;
      summary = '관성(官星)의 명예운이 타오르는 해입니다. 조직에서 승진하거나 중요한 책임자를 맡게 됩니다.';
      highlight = '승진, 리더 자리에 오름, 남녀 모두 훌륭한 배우자/연인운';
      actionTip = '체력 관리에 힘쓰고 조직 내 신망을 두텁게 다지세요.';
      break;
    case '壬':
    case '癸':
    default:
      score = 90;
      summary = '재성(財星)의 수확 기운이 성대하여 생각지도 못한 큰 재물적 보상과 성과가 쏟아집니다.';
      highlight = '목돈 마련, 상여금, 투자 수익, 횡재운 및 연애 열매';
      actionTip = '들어온 재물을 지혜롭게 관리하고 재투자의 기틀을 만드세요.';
      break;
  }

  // 12개월 운세 흐름 그래프 데이터
  const monthlyTrends = [
    { month: '1월', score: 75, desc: '새해 구상 및 기반 정리' },
    { month: '2월', score: 82, desc: '새로운 프로젝트 시작' },
    { month: '3월', score: 88, desc: '귀인의 도움과 협력' },
    { month: '4월', score: 90, desc: '성과 창출 및 인지도 업' },
    { month: '5월', score: 95, desc: '상반기 최고 대박 성과' },
    { month: '6월', score: 86, desc: '내실 다지기 및 재충전' },
    { month: '7월', score: 84, desc: '계약 및 자산 보관' },
    { month: '8월', score: 89, desc: '해외/이동운 활발' },
    { month: '9월', score: 93, desc: '결실을 맺는 수확의 달' },
    { month: '10월', score: 87, desc: '명예 및 위상 상승' },
    { month: '11월', score: 80, desc: '지출 정리 및 정돈' },
    { month: '12월', score: 91, desc: '연말 대미를 장식하는 보상' },
  ];

  return {
    yearTitle: '2026 병오년 (丙午年) 붉은 말의 해',
    score,
    summary,
    highlight,
    actionTip,
    monthlyTrends
  };
}

function generateCategoryReports({ name, gender, dayStemInfo, elementsScore, pillars, yongShinInfo }) {
  const dayMasterName = dayStemInfo.name;
  const dayNature = dayStemInfo.nature;

  return {
    overall: {
      title: '종합 총운 (Overall Destiny)',
      subtitle: `${dayMasterName} (${dayNature}) 타고난 일간의 천명`,
      badge: '타고난 기운 분석',
      content: [
        `당신은 ${dayMasterName} 일간을 타고나 ${dayNature}의 고유한 에너지를 지니고 있습니다. ${dayStemInfo.desc}.`,
        `사주 전체에서 가장 영향력이 큰 주오행은 [${elementsScore.dominant.korean}] 기운으로, 타인에게 강한 신뢰와 뚜렷한 존재감을 안겨줍니다.`,
        `${yongShinInfo.statusText} 인생의 주요 터닝 포인트마다 [${yongShinInfo.yongShin.korean}] 기운을 잘 활용하시면 모든 일이 막힘없이 술술 풀릴 것입니다.`
      ]
    },
    wealth: {
      title: '재물 & 부의 운세 (Wealth Fortune)',
      subtitle: '돈을 끌어당기는 자력과 자산 형성 타이밍',
      badge: '재운 & 투자',
      content: [
        `당신의 사주는 체계적인 분석력과 과감한 실행력이 조화를 이루는 재물 구조를 가지고 있습니다.`,
        `특히 유동 자산을 운용하거나 본인의 전문 기술/노하우를 바탕으로 한 부가가치 창출에 큰 재능을 발휘합니다.`,
        `추천 재물 길성 아이템: 행운의 색상인 ${yongShinInfo.yongShin.korean} 관련 소품이나 방향(${yongShinInfo.yongShin.direction})을 가까이 하시면 부의 기운이 배가됩니다.`
      ]
    },
    love: {
      title: '연애 & 결혼운 (Love & Romance)',
      subtitle: '운명적 인연의 특징과 찰떡 관계 레시피',
      badge: '인연 & 애정운',
      content: [
        `솔직하고 다정한 매력으로 이성의 마음을 사로잡는 기운을 가졌습니다.`,
        `서로의 영역을 존중하면서도 결정적인 순간에 울타리가 되어주는 배우자와 깊고 오래 지속되는 사랑을 맺게 됩니다.`,
        `인연을 만날 때 조언: 상대방의 조용한 말에 귀 기울여주고 본인의 따뜻한 온기를 전할 때 상대방의 마음이 크게 열립니다.`
      ]
    },
    career: {
      title: '직업 & 사업 성공운 (Career & Success)',
      subtitle: '나의 잠재력이 폭발하는 직무 및 비즈니스 분야',
      badge: '커리어 & 명예',
      content: [
        `수동적인 업무보다는 자신의 아이디어와 판단으로 주도하는 직무에서 최고의 기량을 나타냅니다.`,
        `추천 적성 분야: 기획, 창의적 콘텐츠, 전문 분야 컨설팅, 경영/리더십, 기술 개발 및 교육 분야.`,
        `조직 생활에서는 후배와 동료를 아우르는 친화력으로 수장 자리에 빠르게 오를 소양을 지니고 있습니다.`
      ]
    },
    health: {
      title: '건강 & 오행 힐링 팁 (Health & Wellness)',
      subtitle: '신체 오장육부 밸런스와 에너지를 채우는법',
      badge: '건강 & 체력',
      content: [
        elementsScore.missing.length > 0 
          ? `주의해야 할 부족 오행: [${elementsScore.missing.map(e => e.korean).join(', ')}] 기운이 다소 약할 수 있습니다.`
          : '오행이 전반적으로 고르게 분포되어 강건한 체력과 균형 잡힌 면역력을 지니고 계십니다.',
        `추천 웰니스 습관: ${yongShinInfo.yongShin.luckyItems}을(를) 활용하여 일상에서 활력을 되찾아보세요.`,
        `주의 신체 부위: ${elementsScore.dominant.vulnerableOrgans} 부위의 피로를 예방하기 위해 주기적인 스트레칭과 규칙적인 휴식을 추천합니다.`
      ]
    }
  };
}
