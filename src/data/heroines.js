export const EXPRESSIONS = ['neutral', 'smile', 'blush', 'shy', 'excited', 'sad'];

export const EXPRESSION_LABELS = {
  neutral: '기본',
  smile: '미소',
  blush: '수줍은 홍조',
  shy: '부끄러움',
  excited: '반짝 설렘',
  sad: '아쉬움'
};

export const AFFECTION_THRESHOLDS = [0, 2, 5, 8, 12]; // Lv.1 ~ Lv.5

export function getAffectionLevel(points = 0) {
  let lv = 1;
  for (let i = 0; i < AFFECTION_THRESHOLDS.length; i += 1) {
    if (points >= AFFECTION_THRESHOLDS[i]) {
      lv = i + 1;
    }
  }
  return Math.min(5, lv);
}

export const HEROINES = {
  hana: {
    id: 'hana',
    name: '하나',
    fullName: '사쿠라기 하나',
    role: '벚꽃빛 햇살 소꿉친구',
    archetype: '다정한 햇살 · 소꿉친구',
    accent: '#ff7aa2',
    favoriteScene: 'campus_gate',
    introLine: '“안녕! 오늘도 지각할 뻔했지? 그래도 너랑 같이 걸으니까 아침 공기가 훨씬 달콤해.”',
    profile: '파스텔 핑크 단발에 벚꽃 헤어핀을 꽂은 소꿉친구. 늘 먼저 웃어 주지만 다른 친구 이야기가 나오면 살짝 볼을 부풀린다.',
    styleSpec: {
      hairMain: '#ff9ec2',
      hairShadow: '#e06d99',
      hairHighlight: '#ffe2ee',
      eyeMain: '#ff6b9d',
      eyeDeep: '#a62a58',
      skin: '#fff1e8',
      outfitMain: '#fff8f2',
      outfitSub: '#ff8bb3',
      ribbon: '#ff5288',
      hairStyle: 'sidePonytail',
      accessory: 'sakuraPin'
    }
  },
  sera: {
    id: 'sera',
    name: '세라',
    fullName: '츠키노 세라',
    role: '도서관의 고양이 귀 문학소녀',
    archetype: '차분한 시인 · 쿨데레',
    accent: '#9b8afb',
    favoriteScene: 'library_window',
    introLine: '“조용한 창가 자리, 네 몫도 남겨 두었어. 페이지를 넘기는 소리만으로도 충분히 좋은 오후야.”',
    profile: '라벤더빛 긴 생머리에 고양이 귀 베레모를 즐겨 쓰는 문학소녀. 말수는 적지만 진심이 담긴 한마디에 귀 끝이 금세 붉어진다.',
    styleSpec: {
      hairMain: '#9d8df1',
      hairShadow: '#6656bd',
      hairHighlight: '#dfd8ff',
      eyeMain: '#8b7cf6',
      eyeDeep: '#3d2f87',
      skin: '#fff4f0',
      outfitMain: '#2d284b',
      outfitSub: '#c4b5fd',
      ribbon: '#ffd166',
      hairStyle: 'longStraight',
      accessory: 'catBeret'
    }
  },
  yuzu: {
    id: 'yuzu',
    name: '유즈',
    fullName: '코히나타 유즈',
    role: '방과 후 베이커리 파티시에',
    archetype: '상큼 발랄 · 디저트 요정',
    accent: '#f59e0b',
    favoriteScene: 'sunlit_cafe',
    introLine: '“짠~! 갓 구운 딸기 타르트 시식 1호 당첨이야! 맛있으면 내일도 꼭 들러 줘야 해?”',
    profile: '허니 골드 트윈테일에 커다란 딸기 크림 리본을 묶은 파티시에 지망생. 달콤한 향기와 함께 주변을 단번에 환하게 만든다.',
    styleSpec: {
      hairMain: '#ffcb6b',
      hairShadow: '#d98c2b',
      hairHighlight: '#fff2c2',
      eyeMain: '#f59e0b',
      eyeDeep: '#92400e',
      skin: '#fff2e6',
      outfitMain: '#fffdf7',
      outfitSub: '#6ee7b7',
      ribbon: '#fb7185',
      hairStyle: 'twinTails',
      accessory: 'twinRibbons'
    }
  },
  mio: {
    id: 'mio',
    name: '미오',
    fullName: '호시노 미오',
    role: '천문부의 별빛 몽상가',
    archetype: '순수한 호기심 · 별빛 소녀',
    accent: '#38bdf8',
    favoriteScene: 'starlight_observatory',
    introLine: '“망원경 너머로 보면 작은 별도 엄청 크게 빛나. 음… 너랑 같이 볼 때가 제일 선명해.”',
    profile: '아이스 블루 웨이브 보브에 초승달 핀을 꽂은 천문부원. 밤하늘과 별자리 이야기를 할 때면 눈동자에 별이 담긴 듯 반짝인다.',
    styleSpec: {
      hairMain: '#7dd3fc',
      hairShadow: '#3b82c4',
      hairHighlight: '#e0f7ff',
      eyeMain: '#38bdf8',
      eyeDeep: '#1e3a8a',
      skin: '#fff5f2',
      outfitMain: '#1e294b',
      outfitSub: '#e0f2fe',
      ribbon: '#fde047',
      hairStyle: 'wavyBob',
      accessory: 'moonClip'
    }
  },
  rin: {
    id: 'rin',
    name: '린',
    fullName: '아카네 린',
    role: '학생회 부회장 츤데레 엘리트',
    archetype: '도도한 완벽주의 · 츤데레',
    accent: '#f43f5e',
    favoriteScene: 'student_council',
    introLine: '“흥, 네가 도와주지 않아도 서류는 금방 끝나. …그래도 옆에서 차를 따라 준다면 거절하진 않을게.”',
    profile: '실버 화이트 하이 포니테일에 붉은 매듭 리본이 포인트인 학생회 부회장. 엄격해 보이지만 솔직한 칭찬 앞에서는 꼼짝 못 한다.',
    styleSpec: {
      hairMain: '#e5e7f3',
      hairShadow: '#9ea6c4',
      hairHighlight: '#ffffff',
      eyeMain: '#f43f5e',
      eyeDeep: '#881337',
      skin: '#fff3f1',
      outfitMain: '#581c36',
      outfitSub: '#fff1f2',
      ribbon: '#f43f5e',
      hairStyle: 'highPonytail',
      accessory: 'redRibbon'
    }
  },
  koko: {
    id: 'koko',
    name: '코코',
    fullName: '모리야마 코코',
    role: '온실의 토끼 귀 보타니스트',
    archetype: '포근한 치유계 · 꽃말 소녀',
    accent: '#34d399',
    favoriteScene: 'botanical_garden',
    introLine: '“어서 와요… 방금 피어난 캐모마일 향기가 참 좋죠? 오늘은 꽃말 하나 선물해 드릴게요.”',
    profile: '민트빛 소프트 컬에 하얀 토끼 귀 리본 머리띠를 쓴 원예부 소녀. 조용한 유리 온실에서 꽃을 가꾸며 다정한 말로 마음을 녹여 준다.',
    styleSpec: {
      hairMain: '#7be4bc',
      hairShadow: '#3ba37e',
      hairHighlight: '#d8fff0',
      eyeMain: '#10b981',
      eyeDeep: '#065f46',
      skin: '#fff5ec',
      outfitMain: '#f4fbf7',
      outfitSub: '#a7f3d0',
      ribbon: '#f9a8d4',
      hairStyle: 'softCurl',
      accessory: 'bunnyEars'
    }
  }
};

export const HEROINE_LIST = Object.values(HEROINES);
