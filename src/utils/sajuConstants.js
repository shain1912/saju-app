// 사주팔자 기본 데이터 및 한글 매핑

export const ELEMENTS = {
  wood: {
    key: 'wood',
    hanja: '木',
    korean: '목 (나무)',
    color: '#10B981',
    lightBg: '#ECFDF5',
    borderColor: '#34D399',
    badgeClass: 'bg-emerald-950/60 text-emerald-400 border-emerald-700/50',
    symbol: '🌲',
    direction: '동쪽',
    season: '봄',
    traits: ['어진 마음(仁)', '성장', '창의성', '독립심', '추진력'],
    vulnerableOrgans: '간, 담, 눈, 근육, 신경계',
    luckyItems: '화초, 목공예품, 청색/초록색 의류, 아침 산책',
  },
  fire: {
    key: 'fire',
    hanja: '火',
    korean: '화 (불)',
    color: '#EF4444',
    lightBg: '#FEF2F2',
    borderColor: '#F87171',
    badgeClass: 'bg-rose-950/60 text-rose-400 border-rose-700/50',
    symbol: '🔥',
    direction: '남쪽',
    season: '여름',
    traits: ['예의(禮)', '열정', '명랑함', '자기표현', '솔직함'],
    vulnerableOrgans: '심장, 소장, 혈관, 혀, 정신 건강',
    luckyItems: '조명, 붉은색/분홍색 소품, 명상, 화려한 디자인',
  },
  earth: {
    key: 'earth',
    hanja: '土',
    korean: '토 (흙)',
    color: '#F59E0B',
    lightBg: '#FFFBEB',
    borderColor: '#FBBF24',
    badgeClass: 'bg-amber-950/60 text-amber-400 border-amber-700/50',
    symbol: '⛰️',
    direction: '중앙',
    season: '환절기',
    traits: ['신뢰(信)', '중용', '포용력', '안정감', '조율'],
    vulnerableOrgans: '위장, 비장, 피부, 입술',
    luckyItems: '도자기, 노란색/갈색 소품, 황토, 등산',
  },
  metal: {
    key: 'metal',
    hanja: '金',
    korean: '금 (쇠/보석)',
    color: '#94A3B8',
    lightBg: '#F8FAFC',
    borderColor: '#CBD5E1',
    badgeClass: 'bg-slate-900/60 text-slate-300 border-slate-600/50',
    symbol: '⚔️',
    direction: '서쪽',
    season: '가을',
    traits: ['의리(義)', '결단력', '절제', '정확성', '원칙주의'],
    vulnerableOrgans: '폐, 대장, 호흡기, 피부, 뼈',
    luckyItems: '금속 액세서리, 흰색/은색 소품, 정돈된 환경',
  },
  water: {
    key: 'water',
    hanja: '水',
    korean: '수 (물)',
    color: '#3B82F6',
    lightBg: '#EFF6FF',
    borderColor: '#60A5FA',
    badgeClass: 'bg-blue-950/60 text-blue-400 border-blue-700/50',
    symbol: '🌊',
    direction: '북쪽',
    season: '겨울',
    traits: ['지혜(智)', '유연성', '직관력', '적응력', '깊은 사색'],
    vulnerableOrgans: '신장, 방광, 생식기, 귀, 혈액순환',
    luckyItems: '수족관, 검은색/보라색 소품, 반신욕, 독서',
  },
};

// 10 천간 (Heavenly Stems)
export const STEMS = {
  甲: { hanja: '甲', korean: '갑', element: 'wood', yinYang: '양', name: '갑목', nature: '동량지목 (큰 소나무, 오크나무)', desc: '리더십과곧은 소신,곧은 추진력을 지닌 당당한 성향' },
  乙: { hanja: '乙', korean: '을', element: 'wood', yinYang: '음', name: '을목', nature: '화초/덩굴 (생명력 있는 화초)', desc: '유연함과 끈기, 뛰어난 적응력과 적응 능력을 지닌 성향' },
  丙: { hanja: '丙', korean: '병', element: 'fire', yinYang: '양', name: '병화', nature: '태양 (밝게 비추는 햇살)', desc: '열정적이고 화려하며 주위를 밝히는 보살핌과 리더십' },
  丁: { hanja: '丁', korean: '정', element: 'fire', yinYang: '음', name: '정화', nature: '등불/촛불 (따스한 온기)', desc: '섬세하고 따뜻하며 은근한 집념과 집중력을 가진 성향' },
  戊: { hanja: '戊', korean: '무', element: 'earth', yinYang: '양', name: '무토', nature: '고산/광야 (넓고 웅장한 산)', desc: '포용력이 넓고 묵묵하며 신뢰감을 주는 중후한 성향' },
  己: { hanja: '己', korean: '기', element: 'earth', yinYang: '음', name: '기토', nature: '전답/옥토 (실속 있는 비옥한 땅)', desc: '자기 관리가 철저하고 자기 사람을 잘 챙기는 실속파' },
  庚: { hanja: '庚', korean: '경', element: 'metal', yinYang: '양', name: '경금', nature: '원석/무쇠 (강인한 칼과 바위)', desc: '결단력이 명확하고 의리가 넘치며 결단력 있는 성향' },
  辛: { hanja: '辛', korean: '신', element: 'metal', yinYang: '음', name: '신금', nature: '보석/다이아몬드 (섬세한 칼)', desc: '자존심이 높고 완벽주의 성향이며 섬세한 예술적 감각' },
  壬: { hanja: '壬', korean: '임', element: 'water', yinYang: '양', name: '임수', nature: '대해/호수 (넓고 깊은 바다)', desc: '시야가 넓고 지혜로우며 임기응변에 강한 대범함' },
  癸: { hanja: '癸', korean: '계', element: 'water', yinYang: '음', name: '계수', nature: '단비/샘물 (계곡의 맑은 물)', desc: '지혜롭고 타인의 마음을 잘 이해하며 조용히 스며드는 성향' },
};

// 12 지지 (Earthly Branches)
export const BRANCHES = {
  子: { hanja: '子', korean: '자', animal: '쥐', element: 'water', yinYang: '음', hour: '23:00 ~ 01:00', season: '자월 (12월)' },
  丑: { hanja: '丑', korean: '축', animal: '소', element: 'earth', yinYang: '음', hour: '01:00 ~ 03:00', season: '축월 (1월)' },
  寅: { hanja: '寅', korean: '인', animal: '호랑이', element: 'wood', yinYang: '양', hour: '03:00 ~ 05:00', season: '인월 (2월)' },
  卯: { hanja: '卯', korean: '묘', animal: '토끼', element: 'wood', yinYang: '음', hour: '05:00 ~ 07:00', season: '묘월 (3월)' },
  辰: { hanja: '辰', korean: '진', animal: '용', element: 'earth', yinYang: '양', hour: '07:00 ~ 09:00', season: '진월 (4월)' },
  巳: { hanja: '巳', korean: '사', animal: '뱀', element: 'fire', yinYang: '음', hour: '09:00 ~ 11:00', season: '사월 (5월)' },
  午: { hanja: '午', korean: '오', animal: '말', element: 'fire', yinYang: '양', hour: '11:00 ~ 13:00', season: '오월 (6월)' },
  未: { hanja: '未', korean: '미', animal: '양', element: 'earth', yinYang: '음', hour: '13:00 ~ 15:00', season: '미월 (7월)' },
  申: { hanja: '申', korean: '신', animal: '원숭이', element: 'metal', yinYang: '양', hour: '15:00 ~ 17:00', season: '신월 (8월)' },
  酉: { hanja: '酉', korean: '유', animal: '닭', element: 'metal', yinYang: '음', hour: '17:00 ~ 19:00', season: '유월 (9월)' },
  戌: { hanja: '戌', korean: '술', animal: '개', element: 'earth', yinYang: '양', hour: '19:00 ~ 21:00', season: '술월 (10월)' },
  亥: { hanja: '亥', korean: '해', animal: '돼지', element: 'water', yinYang: '양', hour: '21:00 ~ 23:00', season: '해월 (11월)' },
};

// 십성 (Ten Gods) 한자 -> 한글 및 설명 매핑
export const SHI_SHEN_MAP = {
  '比肩': { name: '비견', category: '자아/동료', desc: '주관, 독립심, 추진력, 동료운' },
  '劫财': { name: '겁재', category: '경쟁/재물', desc: '승부욕, 결단력, 투자 유의, 과감함' },
  '食神': { name: '식신', category: '표현/복록', desc: '전문성, 창의력, 식복, 여유' },
  '伤官': { name: '상관', category: '언변/재능', desc: '아이디어, 임기응변, 개성, 파격' },
  '偏财': { name: '편재', category: '유동재물', desc: '투자운, 사업 수단, 융통성, 대재' },
  '正财': { name: '정재', category: '고정재물', desc: '성실성, 저축, 신용, 안전한 부' },
  '七杀': { name: '편관', category: '명예/권력', desc: '리더십, 결단, 조직운, 권력' },
  '偏官': { name: '편관', category: '명예/권력', desc: '리더십, 결단, 조직운, 권력' },
  '正官': { name: '정관', category: '원칙/직장', desc: '품격, 직장운, 규칙, 명예' },
  '偏印': { name: '편인', category: '직관/학문', desc: '기발함, 순발력, 특수 학문, 기술' },
  '正印': { name: '정인', category: '귀인/문서', desc: '학업운, 스승의 후원, 자격증, 안정' },
  '日主': { name: '본인(일간)', category: '주체', desc: '사주의 중심이 되는 나 자신' },
};

// 12 운성 (12 Life Stages)
export const DI_SHI_MAP = {
  '长生': { name: '장생', stage: '탄생', energy: '매우 긍정', desc: '새로운 시작과 주위 사람들의 귀인 조력' },
  '沐浴': { name: '목욕', stage: '새단장', energy: '변화/매력', desc: '예술성, 호기심, 매력 발산 및 다채로운 경험' },
  '冠带': { name: '관대', stage: '입문', energy: '성장', desc: '의욕이 넘치며 조직 및 사회 진출 발판' },
  '临官': { name: '건록', stage: '자립', energy: '왕성', desc: '경제적 독립과 자신감 넘치는 성장' },
  '建禄': { name: '건록', stage: '자립', energy: '왕성', desc: '경제적 독립과 자신감 넘치는 성장' },
  '帝旺': { name: '제왕', stage: '전성기', energy: '최고조', desc: '카리스마와 최고의 리더십, 성취' },
  '衰': { name: '쇠', stage: '원숙', energy: '안정', desc: '무리하지 않는 지혜와 내실 다지기' },
  '病': { name: '병', stage: '휴식', energy: '섬세', desc: '직관력과 감수성, 안정이 필요한 시기' },
  '死': { name: '사', stage: '사색', energy: '집중', desc: '깊은 학구열과 정신적 집중에 유리' },
  '墓': { name: '묘', stage: '보관', energy: '저축', desc: '자산 축적과 결실 보존에 탁월' },
  '绝': { name: '절', stage: '전환', energy: '새출발', desc: '기존의 구습을 바꾸고 반전을 꾀함' },
  '胎': { name: '태', stage: '잉태', energy: '희망', desc: '새로운 계획 수립과 씨앗 뿌리기' },
  '养': { name: '양', stage: '양육', energy: '안정', desc: '보호받으며 순탄하게 성장함' },
};

// 신살 규칙 정의 (일간/일지 기준 계산)
export const SHIN_SAL_RULES = [
  {
    name: '천을귀인 (天乙貴人)',
    type: 'gil',
    badge: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    desc: '최고의 길성! 어려움이 닥쳐도 귀인의 도움을 받아 액운을 물리치는 강운',
    check: (dayGan, branch) => {
      const map = {
        '甲': ['丑', '未'], '戊': ['丑', '未'], '庚': ['丑', '未'],
        '乙': ['子', '申'], '己': ['子', '申'],
        '丙': ['亥', '酉'], '丁': ['亥', '酉'],
        '辛': ['寅', '午'],
        '壬': ['卯', '巳'], '癸': ['卯', '巳']
      };
      return map[dayGan]?.includes(branch) || false;
    }
  },
  {
    name: '도화살 (桃花煞)',
    type: 'special',
    badge: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    desc: '타인을 끌어당기는 치명적 매력! 방송, 인플루언서, 예술, 연애에서 독보적 인기',
    check: (dayGan, branch, yearZhi, dayZhi) => {
      // 년지 또는 일지 기준 도화
      const map = {
        '申': '酉', '子': '酉', '辰': '酉',
        '巳': '午', '酉': '午', '丑': '午',
        '寅': '卯', '午': '卯', '戌': '卯',
        '亥': '子', '卯': '子', '未': '子'
      };
      return map[yearZhi] === branch || map[dayZhi] === branch || ['子', '午', '卯', '酉'].includes(branch);
    }
  },
  {
    name: '역마살 (驛馬煞)',
    type: 'special',
    badge: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    desc: '지구촌을 누비는 글로벌 기운! 이동, 여행, 해외 사업, 출장에서 대성',
    check: (dayGan, branch, yearZhi, dayZhi) => {
      const map = {
        '申': '寅', '子': '寅', '辰': '寅',
        '寅': '申', '午': '申', '戌': '申',
        '巳': '亥', '酉': '亥', '丑': '亥',
        '亥': '巳', '卯': '巳', '未': '巳'
      };
      return map[yearZhi] === branch || map[dayZhi] === branch;
    }
  },
  {
    name: '화개살 (華蓋煞)',
    type: 'special',
    badge: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    desc: '깊은 철학과 예술적 감수성! 학문, 창작, 사색 및 영성이 높음',
    check: (dayGan, branch, yearZhi, dayZhi) => {
      const map = {
        '申': '辰', '子': '辰', '辰': '辰',
        '寅': '戌', '午': '戌', '戌': '戌',
        '巳': '丑', '酉': '丑', '丑': '丑',
        '亥': '未', '卯': '未', '未': '未'
      };
      return map[yearZhi] === branch || map[dayZhi] === branch;
    }
  },
  {
    name: '문창귀인 (文昌貴人)',
    type: 'gil',
    badge: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    desc: '학업과 문장력의 길성! 시험 합격, 비즈니스 문서 작성, 지적 명성',
    check: (dayGan, branch) => {
      const map = {
        '甲': '巳', '乙': '午', '丙': '申', '丁': '酉',
        '戊': '申', '己': '酉', '庚': '亥', '辛': '子',
        '壬': '寅', '癸': '卯'
      };
      return map[dayGan] === branch;
    }
  },
  {
    name: '홍염살 (紅艶煞)',
    type: 'special',
    badge: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
    desc: '다정하고 친근한 미소로 남녀의 마음을 사로잡는 매력 살',
    check: (dayGan, branch) => {
      const map = {
        '甲': '午', '乙': '午', '丙': '寅', '丁': '未',
        '戊': '辰', '己': '辰', '庚': '戌', '辛': '酉',
        '壬': '子', '癸': '申'
      };
      return map[dayGan] === branch;
    }
  },
  {
    name: '양인살 (羊刃煞)',
    type: 'special',
    badge: 'bg-red-500/20 text-red-300 border-red-500/40',
    desc: '강인한 집념과 결단력! 프로페셔널한 칼을 갈아 대성하는 기운',
    check: (dayGan, branch) => {
      const map = {
        '甲': '卯', '丙': '午', '戊': '午', '庚': '酉', '壬': '子'
      };
      return map[dayGan] === branch;
    }
  }
];
