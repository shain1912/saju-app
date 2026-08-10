import { calculateSaju } from './sajuEngine';
import { ELEMENTS } from './sajuConstants';

/**
 * 두 사람의 사주를 정밀 비교분석하는 궁합 엔진
 */
export function calculateCompatibility(person1Data, person2Data) {
  const saju1 = calculateSaju(person1Data);
  const saju2 = calculateSaju(person2Data);

  const stem1 = saju1.dayStemInfo;
  const stem2 = saju2.dayStemInfo;

  const elem1 = stem1.element;
  const elem2 = stem2.element;

  // 천간합 (Heavenly Stem Combinations - 5 Harmony Pairs)
  const stemCombos = {
    '甲己': '갑기합 (土로 화함) - 두터운 신뢰와 부귀를 가져다주는 백년해로 궁합',
    '己甲': '갑기합 (土로 화함) - 두터운 신뢰와 부귀를 가져다주는 백년해로 궁합',
    '乙庚': '을경합 (金으로 화함) - 의리와 서호의 단점까지 보완해주는 철통 궁합',
    '庚乙': '을경합 (金으로 화함) - 의리와 서호의 단점까지 보완해주는 철통 궁합',
    '丙辛': '병신합 (水로 화함) - 열정과 섬세함이 만난 극강의 매력 합',
    '辛丙': '병신합 (水로 화함) - 열정과 섬세함이 만난 극강의 매력 합',
    '丁壬': '정임합 (木으로 화함) - 따뜻하고 로맨틱한 분위기가 넘치는 다정 궁합',
    '壬丁': '정임합 (木으로 화함) - 따뜻하고 로맨틱한 분위기가 넘치는 다정 궁합',
    '戊癸': '무계합 (火로 화함) - 지혜와 묵직함이 합을 이루는 귀인 궁합',
    '癸戊': '무계합 (火로 화함) - 지혜와 묵직함이 합을 이루는 귀인 궁합',
  };

  const pairKey = stem1.hanja + stem2.hanja;
  const specialCombo = stemCombos[pairKey] || null;

  // 기본 점수 계산 (70점 베이스 + 오행 상생/상극 + 천간합 + 용신 보완)
  let score = 78;

  // 오행 상생 관계 (Wood->Fire->Earth->Metal->Water->Wood)
  const sangSaeng = {
    wood: 'fire', fire: 'earth', earth: 'metal', metal: 'water', water: 'wood'
  };

  let elementHarmonyText = '';
  if (elem1 === elem2) {
    score += 8;
    elementHarmonyText = `동일한 오행([${ELEMENTS[elem1].korean}])의 만남으로 서로 통하는 공감대와 깊은 이해심이 강점입니다.`;
  } else if (sangSaeng[elem1] === elem2 || sangSaeng[elem2] === elem1) {
    score += 15;
    elementHarmonyText = `오행 상생([${ELEMENTS[elem1].korean}] ↔ [${ELEMENTS[elem2].korean}])의 아름다운 관계로 한 사람이 지칠 때 다른 사람이 큰 힘과 활력을 불어넣어 줍니다.`;
  } else {
    score += 5;
    elementHarmonyText = `오행의 성향 차이가 존재하지만([${ELEMENTS[elem1].korean}] & [${ELEMENTS[elem2].korean}]), 서로 다른 매력에 끌려 시너지를 발휘하는 조합입니다.`;
  }

  if (specialCombo) {
    score += 10;
  }

  // 상한선 제한 (Max 99점)
  score = Math.min(99, Math.max(60, score));

  return {
    person1: { name: saju1.userInfo.name, stem: stem1, saju: saju1 },
    person2: { name: saju2.userInfo.name, stem: stem2, saju: saju2 },
    score,
    specialCombo,
    elementHarmonyText,
    chemistry: {
      love: {
        score: Math.min(99, score + 2),
        title: '애정 & 로맨틱 케미',
        desc: '서로를 바라보는 시선에 따스함이 넘치며, 함께 있을 때 가장 마음이 편안해집니다.'
      },
      wealth: {
        score: Math.min(99, score - 3),
        title: '재물 & 부의 시너지',
        desc: '한 사람은 자산을 불리고 다른 사람은 합리적으로 지출을 조율하는 최고의 경제 동반자입니다.'
      },
      communication: {
        score: Math.min(99, score + 4),
        title: '대화 & 티키타카',
        desc: '생각의 흐름이 유사하여 말하지 않아도 서로의 속마음을 한눈에 알아차립니다.'
      },
      marriage: {
        score: Math.min(99, score),
        title: '장기적 미래 & 백년해로',
        desc: '단점은 가려주고 장점은 극대화하여 평생을 서로의 후원자로 함께할 훌륭한 인연입니다.'
      }
    },
    advice: [
      '서로의 고유한 공간과 취향을 존중해 주실 때 관계의 빛이 더욱 찬란해집니다.',
      '중요한 결정을 내릴 때 상대방의 조언을 우선적으로 청하면 실패가 없고 이익이 배가됩니다.',
      `서로의 행운의 오행 소품(${saju1.yongShinInfo.yongShin.korean}, ${saju2.yongShinInfo.yongShin.korean})을 선물하며 정을 쌓아보세요.`
    ]
  };
}
