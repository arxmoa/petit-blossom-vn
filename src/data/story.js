export const STORY_START_NODE = 'pro_1';

export const EMOTION_FX_TYPES = ['none', 'hearts', 'sparkles', 'blushAura', 'sweat', 'exclaim'];

/**
 * Node schema:
 * - id, chapter, time, scene, characters, speaker, text
 * - camera?: { zoom?: number, panX?: number, panY?: number, bgBlur?: number, shake?: boolean }
 * - fx?: { type: 'hearts'|'sparkles'|'blushAura'|'sweat'|'exclaim', position?: 'left'|'center'|'right' }
 * - choices?, next?, endingRoute?, forceEnding?
 */
export const STORY_NODES = {
  // =========================================================================
  // PROLOGUE: 벚꽃 교문에서의 만남
  // =========================================================================
  pro_1: {
    id: 'pro_1',
    chapter: 'PROLOGUE',
    time: '아침',
    scene: 'campus_gate',
    camera: { zoom: 1.03, panX: 0, panY: 0, bgBlur: 0 },
    characters: [],
    speaker: 'narrator',
    text: '연분홍 벚꽃잎이 햇살을 머금고 흩날리는 봄날 아침.\n새 학기와 학원제 준비가 겹친 오늘은, 유난히 설레는 바람이 불어오고 있었다.',
    next: 'pro_2'
  },
  pro_2: {
    id: 'pro_2',
    chapter: 'PROLOGUE',
    time: '아침',
    scene: 'campus_gate',
    camera: { zoom: 1.08, panX: 0, panY: 2, bgBlur: 2 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'hana', expression: 'excited', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'hana',
    text: '“어, 드디어 왔다! 오늘도 교문 앞에서 기다렸는데, 벚꽃 구경하느라 늦은 거지?”',
    next: 'pro_3'
  },
  pro_3: {
    id: 'pro_3',
    chapter: 'PROLOGUE',
    time: '아침',
    scene: 'campus_gate',
    camera: { zoom: 1.0, panX: 0, panY: 0, bgBlur: 1 },
    fx: { type: 'exclaim', position: 'right' },
    characters: [
      { id: 'hana', expression: 'smile', position: 'left', focus: false },
      { id: 'yuzu', expression: 'excited', position: 'right', focus: true, bounce: true }
    ],
    speaker: 'yuzu',
    text: '“우와, 둘이 오늘도 사이좋네! 나도 방금 갓 구운 크루아상 챙겨 왔어. 학원제 전야까지 앞으로 하루뿐이잖아!”',
    next: 'pro_4'
  },
  pro_4: {
    id: 'pro_4',
    chapter: 'PROLOGUE',
    time: '아침',
    scene: 'campus_gate',
    camera: { zoom: 1.04, panX: -1.5, panY: 1, bgBlur: 2 },
    fx: { type: 'blushAura', position: 'left' },
    characters: [
      { id: 'hana', expression: 'blush', position: 'left', focus: true },
      { id: 'yuzu', expression: 'smile', position: 'right', focus: false }
    ],
    speaker: 'hana',
    text: '“오늘 밤 초롱불 축제까지 시간이 금방 갈 텐데… 너는 아침 첫 시간을 누구랑 보낼 거야?”',
    choices: [
      {
        label: '“하나랑 벚꽃길 끝까지 천천히 걸을래.”',
        tag: '하나 ♡+2',
        accent: '#ff7aa2',
        affection: { hana: 2 },
        next: 'ch1_hana_1'
      },
      {
        label: '“조용한 도서관 창가에 세라가 있을 것 같아.”',
        tag: '세라 ♡+2',
        accent: '#9b8afb',
        affection: { sera: 2 },
        next: 'ch1_sera_1'
      },
      {
        label: '“유즈네 베이커리에서 달콤한 아침을 시작할래!”',
        tag: '유즈 ♡+2',
        accent: '#f59e0b',
        affection: { yuzu: 2 },
        next: 'ch1_yuzu_1'
      }
    ]
  },

  // =========================================================================
  // CHAPTER 1: 햇살이 스며드는 오전 (하나 / 세라 / 유즈)
  // =========================================================================
  ch1_hana_1: {
    id: 'ch1_hana_1',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'campus_gate',
    camera: { zoom: 1.1, panX: 0, panY: 2, bgBlur: 2.5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'hana', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'hana',
    text: '“정말? 에헤헤… 사실 아까부터 네가 나랑 같이 걸어 줬으면 좋겠다고 생각했어. 자, 머리 위에 벚꽃잎 떨어졌다!”',
    next: 'ch1_hana_2'
  },
  ch1_hana_2: {
    id: 'ch1_hana_2',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'campus_gate',
    camera: { zoom: 1.16, panX: 0, panY: 3, bgBlur: 3.5 },
    fx: { type: 'blushAura', position: 'center' },
    characters: [
      { id: 'hana', expression: 'shy', position: 'center', focus: true }
    ],
    speaker: 'hana',
    text: '하나가 까치발을 들고 내 머리카락 위의 꽃잎을 떼어 주며 살짝 시선을 피했다.\n“어, 어때? 내 벚꽃 헤어핀… 오늘따라 좀 잘 어울려?”',
    choices: [
      {
        label: '“응, 오늘 본 벚꽃 중에 제일 예뻐.”',
        tag: '하나 ♡+3',
        accent: '#ff7aa2',
        affection: { hana: 3 },
        next: 'ch1_hana_react_sweet'
      },
      {
        label: '“어릴 때부터 하나한텐 분홍색이 제일 잘 어울렸지.”',
        tag: '하나 ♡+2',
        accent: '#ff7aa2',
        affection: { hana: 2 },
        next: 'ch1_hana_react_warm'
      }
    ]
  },
  ch1_hana_react_sweet: {
    id: 'ch1_hana_react_sweet',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'campus_gate',
    camera: { zoom: 1.2, panX: 0, panY: 4, bgBlur: 4, shake: true },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'hana', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'hana',
    text: '“으악, 반칙이야! 그런 말을 아무렇지도 않게 하면 내가 심장이 너무 빨리 뛰잖아… 그래도, 고마워.”',
    next: 'ch2_hub'
  },
  ch1_hana_react_warm: {
    id: 'ch1_hana_react_warm',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'campus_gate',
    camera: { zoom: 1.08, panX: 0, panY: 2, bgBlur: 2 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'hana', expression: 'smile', position: 'center', focus: true }
    ],
    speaker: 'hana',
    text: '“후훗, 역시 내 취향을 제일 잘 아는 건 너뿐이네. 방과 후에도 꼭 시간 비워 둬야 해?”',
    next: 'ch2_hub'
  },

  ch1_sera_1: {
    id: 'ch1_sera_1',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'library_window',
    camera: { zoom: 1.06, panX: 0, panY: 1, bgBlur: 1.5 },
    characters: [
      { id: 'sera', expression: 'neutral', position: 'center', focus: true }
    ],
    speaker: 'sera',
    text: '도서관 창가에는 고양이 귀 베레모를 쓴 세라가 햇살을 받으며 시집을 펼치고 있었다.\n“…왔구나. 네가 올 것 같아서 따뜻한 홍차를 두 잔 준비해 뒀어.”',
    next: 'ch1_sera_2'
  },
  ch1_sera_2: {
    id: 'ch1_sera_2',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'library_window',
    camera: { zoom: 1.14, panX: 0, panY: 3, bgBlur: 3 },
    fx: { type: 'blushAura', position: 'center' },
    characters: [
      { id: 'sera', expression: 'shy', position: 'center', focus: true }
    ],
    speaker: 'sera',
    text: '“여기… 내가 좋아하는 구절에 밑줄을 그어 뒀는데, 네 생각도 들려줄 수 있을까?”',
    choices: [
      {
        label: '“세라가 고른 문장이라면 분명 따뜻할 거야. 같이 읽자.”',
        tag: '세라 ♡+3',
        accent: '#9b8afb',
        affection: { sera: 3 },
        next: 'ch1_sera_react_sweet'
      },
      {
        label: '“베레모 고양이 귀가 햇빛에 반짝여서 집중이 안 될지도 몰라.”',
        tag: '세라 ♡+2',
        accent: '#9b8afb',
        affection: { sera: 2 },
        next: 'ch1_sera_react_blush'
      }
    ]
  },
  ch1_sera_react_sweet: {
    id: 'ch1_sera_react_sweet',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'library_window',
    camera: { zoom: 1.16, panX: 0, panY: 3, bgBlur: 3.5 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'sera', expression: 'smile', position: 'center', focus: true }
    ],
    speaker: 'sera',
    text: '세라가 조용히 미소 지으며 책장을 내 쪽으로 조금 더 당겨 놓았다.\n“…너와 함께 읽으니까 같은 문장도 훨씬 선명하게 들려.”',
    next: 'ch2_hub'
  },
  ch1_sera_react_blush: {
    id: 'ch1_sera_react_blush',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'library_window',
    camera: { zoom: 1.18, panX: 0, panY: 3.5, bgBlur: 4 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'sera', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'sera',
    text: '“으… 갑자기 그런 걸 보면 어떡해. …그래도, 네가 귀엽다고 해 준다면 계속 쓰고 있을게.”',
    next: 'ch2_hub'
  },

  ch1_yuzu_1: {
    id: 'ch1_yuzu_1',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'sunlit_cafe',
    camera: { zoom: 1.08, panX: 0, panY: 2, bgBlur: 2 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'yuzu', expression: 'excited', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'yuzu',
    text: '“어서 와~! 마침 딸기 생크림 타르트가 방금 완성됐거든! 자, 아~ 해 봐!”',
    next: 'ch1_yuzu_2'
  },
  ch1_yuzu_2: {
    id: 'ch1_yuzu_2',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'sunlit_cafe',
    camera: { zoom: 1.14, panX: 0, panY: 3, bgBlur: 3 },
    characters: [
      { id: 'yuzu', expression: 'smile', position: 'center', focus: true }
    ],
    speaker: 'yuzu',
    text: '유즈가 작은 포크를 내밀며 기대 가득한 눈으로 올려다보았다.\n“어때, 어때? 오늘 밤 축제 부스에 낼 신메뉴인데 합격점 줄 수 있어?”',
    choices: [
      {
        label: '“입에서 살살 녹아! 유즈가 만든 건 언제나 100점이야.”',
        tag: '유즈 ♡+3',
        accent: '#f59e0b',
        affection: { yuzu: 3 },
        next: 'ch1_yuzu_react_excited'
      },
      {
        label: '“볼에 생크림 살짝 묻었어, 귀여운 파티시에님.”',
        tag: '유즈 ♡+2',
        accent: '#f59e0b',
        affection: { yuzu: 2 },
        next: 'ch1_yuzu_react_blush'
      }
    ]
  },
  ch1_yuzu_react_excited: {
    id: 'ch1_yuzu_react_excited',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'sunlit_cafe',
    camera: { zoom: 1.18, panX: 0, panY: 3, bgBlur: 3.5 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'yuzu', expression: 'excited', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'yuzu',
    text: '“야호~! 네가 그렇게 말해 주면 자신감 200% 충전이야! 나중에 너만을 위한 특별 케이크도 구워 줄게!”',
    next: 'ch2_hub'
  },
  ch1_yuzu_react_blush: {
    id: 'ch1_yuzu_react_blush',
    chapter: 'CHAPTER 1',
    time: '오전',
    scene: 'sunlit_cafe',
    camera: { zoom: 1.18, panX: 0, panY: 3.5, bgBlur: 4 },
    fx: { type: 'sweat', position: 'center' },
    characters: [
      { id: 'yuzu', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'yuzu',
    text: '“앗, 진짜?! 말해주지 말고 몰래 웃고 있었던 거 아니지?! …에헤헤, 닦아 줘서 고마워.”',
    next: 'ch2_hub'
  },

  // =========================================================================
  // CHAPTER 2: 오후의 비밀 공간 (미오 / 린 / 코코)
  // =========================================================================
  ch2_hub: {
    id: 'ch2_hub',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'rooftop_sunset',
    camera: { zoom: 1.0, panX: 0, panY: 0, bgBlur: 0 },
    characters: [],
    speaker: 'narrator',
    text: '오전 수업이 끝나고 나른한 오후 햇살이 캠퍼스를 감쌌다.\n축제 준비로 저마다 바쁜 친구들이 떠올랐다. 오후에는 어디로 발걸음을 옮겨 볼까?',
    choices: [
      {
        label: '천문부 돔에서 망원경을 손보는 미오를 찾아간다',
        tag: '미오 ♡+2',
        accent: '#38bdf8',
        affection: { mio: 2 },
        next: 'ch2_mio_1'
      },
      {
        label: '학생회실에서 서류를 정리 중인 린을 도와준다',
        tag: '린 ♡+2',
        accent: '#f43f5e',
        affection: { rin: 2 },
        next: 'ch2_rin_1'
      },
      {
        label: '유리 온실에서 꽃을 돌보는 코코에게 들른다',
        tag: '코코 ♡+2',
        accent: '#34d399',
        affection: { koko: 2 },
        next: 'ch2_koko_1'
      }
    ]
  },

  ch2_mio_1: {
    id: 'ch2_mio_1',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'starlight_observatory',
    camera: { zoom: 1.08, panX: 0, panY: 2, bgBlur: 1.5 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'mio', expression: 'excited', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'mio',
    text: '돔 천장이 반쯤 열려 푸른빛이 감도는 천문대.\n“앗, 왔다! 낮에도 별자리를 볼 수 있게 플라네타륨 테스트를 하고 있었어. 같이 누워서 볼래?”',
    next: 'ch2_mio_2'
  },
  ch2_mio_2: {
    id: 'ch2_mio_2',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'starlight_observatory',
    camera: { zoom: 1.14, panX: 0, panY: 3, bgBlur: 3 },
    characters: [
      { id: 'mio', expression: 'smile', position: 'center', focus: true }
    ],
    speaker: 'mio',
    text: '천장에 은하수가 쏟아지자 미오의 눈동자에도 작은 별빛이 반짝였다.\n“저기 제일 밝은 별 보이지? 사실 오늘 밤에 너랑 제일 먼저 보고 싶었던 별이야.”',
    choices: [
      {
        label: '“미오랑 같이 보니까 낮인데도 진짜 별빛 같아.”',
        tag: '미오 ♡+3',
        accent: '#38bdf8',
        affection: { mio: 3 },
        next: 'ch2_mio_react_sweet'
      },
      {
        label: '“초승달 머리장식도 은하수랑 정말 잘 어울린다.”',
        tag: '미오 ♡+2',
        accent: '#38bdf8',
        affection: { mio: 2 },
        next: 'ch2_mio_react_shy'
      }
    ]
  },
  ch2_mio_react_sweet: {
    id: 'ch2_mio_react_sweet',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'starlight_observatory',
    camera: { zoom: 1.2, panX: 0, panY: 3.5, bgBlur: 4 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'mio', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'mio',
    text: '“우와… 가슴이 간질간질해. 밤이 되면 진짜 별빛 아래서 내가 알고 있는 비밀 별자리도 알려 줄게!”',
    next: 'ch3_hub'
  },
  ch2_mio_react_shy: {
    id: 'ch2_mio_react_shy',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'starlight_observatory',
    camera: { zoom: 1.15, panX: 0, panY: 2.5, bgBlur: 3 },
    fx: { type: 'blushAura', position: 'center' },
    characters: [
      { id: 'mio', expression: 'shy', position: 'center', focus: true }
    ],
    speaker: 'mio',
    text: '“에헤… 알아봐 줬구나. 네가 좋아해 줄 것 같아서 오늘 아침에 반짝반짝 닦고 왔거든.”',
    next: 'ch3_hub'
  },

  ch2_rin_1: {
    id: 'ch2_rin_1',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'student_council',
    camera: { zoom: 1.06, panX: 0, panY: 1, bgBlur: 1.5 },
    characters: [
      { id: 'rin', expression: 'neutral', position: 'center', focus: true }
    ],
    speaker: 'rin',
    text: '“어머, 네가 웬일로 학생회실에 다 왔어? …축제 일정표 정리가 조금 밀리긴 했지만, 네가 도와달라고 부탁한 건 아니니까 착각하지 마.”',
    next: 'ch2_rin_2'
  },
  ch2_rin_2: {
    id: 'ch2_rin_2',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'student_council',
    camera: { zoom: 1.13, panX: 0, panY: 2.5, bgBlur: 3 },
    fx: { type: 'sweat', position: 'center' },
    characters: [
      { id: 'rin', expression: 'shy', position: 'center', focus: true }
    ],
    speaker: 'rin',
    text: '말은 그렇게 하면서도 린은 내 앞자리에 따뜻한 레몬티를 슬며시 내려놓았다.\n“…잠깐 쉬어 가는 것도 학생회 규칙엔 어긋나지 않으니까.”',
    choices: [
      {
        label: '“린은 늘 모두를 챙기느라 애쓰는구나. 오늘은 내가 옆에서 도울게.”',
        tag: '린 ♡+3',
        accent: '#f43f5e',
        affection: { rin: 3 },
        next: 'ch2_rin_react_blush'
      },
      {
        label: '“레몬티 향이 딱 린처럼 깔끔하고 기분 좋아.”',
        tag: '린 ♡+2',
        accent: '#f43f5e',
        affection: { rin: 2 },
        next: 'ch2_rin_react_smile'
      }
    ]
  },
  ch2_rin_react_blush: {
    id: 'ch2_rin_react_blush',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'student_council',
    camera: { zoom: 1.2, panX: 0, panY: 3.5, bgBlur: 4, shake: true },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'rin', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'rin',
    text: '“바, 바보… 갑자기 그렇게 진지하게 말하면 내가 뭐라고 답해! …그래도, 네가 있어서 한결 마음이 놓이는 건 사실이야.”',
    next: 'ch3_hub'
  },
  ch2_rin_react_smile: {
    id: 'ch2_rin_react_smile',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'student_council',
    camera: { zoom: 1.12, panX: 0, panY: 2, bgBlur: 2.5 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'rin', expression: 'smile', position: 'center', focus: true }
    ],
    speaker: 'rin',
    text: '“흥, 말솜씨만 늘었네. …뭐, 네가 마음에 들었다면 다음에도 직접 내려 줄게.”',
    next: 'ch3_hub'
  },

  ch2_koko_1: {
    id: 'ch2_koko_1',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'botanical_garden',
    camera: { zoom: 1.07, panX: 0, panY: 1.5, bgBlur: 1.5 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'koko', expression: 'smile', position: 'center', focus: true }
    ],
    speaker: 'koko',
    text: '투명한 유리 온실 안, 토끼 귀 리본을 살랑이며 물을 주던 코코가 부드럽게 돌아보았다.\n“어서 와요. 방금 물방울을 머금은 꽃잎들이 반갑다고 인사하고 있어요.”',
    next: 'ch2_koko_2'
  },
  ch2_koko_2: {
    id: 'ch2_koko_2',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'botanical_garden',
    camera: { zoom: 1.14, panX: 0, panY: 3, bgBlur: 3 },
    fx: { type: 'blushAura', position: 'center' },
    characters: [
      { id: 'koko', expression: 'shy', position: 'center', focus: true }
    ],
    speaker: 'koko',
    text: '코코가 작은 화분 하나를 두 손으로 소중히 내밀었다.\n“오늘 축제 때 나눠 줄 미니 꽃다발을 만들고 있었어요. 당신에게 어울리는 꽃을 하나 골라 볼까요?”',
    choices: [
      {
        label: '“코코가 정성껏 키워 준 꽃이라면 어떤 꽃이든 소중해.”',
        tag: '코코 ♡+3',
        accent: '#34d399',
        affection: { koko: 3 },
        next: 'ch2_koko_react_blush'
      },
      {
        label: '“같이 꽃다발 리본 묶는 걸 도와줄게.”',
        tag: '코코 ♡+2',
        accent: '#34d399',
        affection: { koko: 2 },
        next: 'ch2_koko_react_excited'
      }
    ]
  },
  ch2_koko_react_blush: {
    id: 'ch2_koko_react_blush',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'botanical_garden',
    camera: { zoom: 1.19, panX: 0, panY: 3.5, bgBlur: 4 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'koko', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'koko',
    text: '“어머… 그렇게 다정하게 말씀하시면 제 얼굴이 꽃보다 더 붉어져 버려요. …저녁 노을이 질 때 또 와 주실래요?”',
    next: 'ch3_hub'
  },
  ch2_koko_react_excited: {
    id: 'ch2_koko_react_excited',
    chapter: 'CHAPTER 2',
    time: '오후',
    scene: 'botanical_garden',
    camera: { zoom: 1.15, panX: 0, panY: 2.5, bgBlur: 3 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'koko', expression: 'excited', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'koko',
    text: '“정말요? 손끝이 닿을 때마다 리본이 더 예쁘게 묶이는 것 같아요. 후훗, 고마워요.”',
    next: 'ch3_hub'
  },

  // =========================================================================
  // CHAPTER 3: 방과 후 개별 데이트 에피소드 (6인 전원 개별 데이트!)
  // =========================================================================
  ch3_hub: {
    id: 'ch3_hub',
    chapter: 'CHAPTER 3',
    time: '방과 후',
    scene: 'rooftop_sunset',
    camera: { zoom: 1.02, panX: 0, panY: 0, bgBlur: 0 },
    characters: [],
    speaker: 'narrator',
    text: '복숭아빛 노을이 학교 건물 위로 길게 내려앉는 방과 후.\n초롱불 축제가 열리기 직전, 단둘만의 특별한 데이트 시간을 보낼 수 있다. 누구와 약속을 잡을까?',
    choices: [
      {
        label: '하나와 노을 진 옥상에서 둘만의 추억을 나눈다',
        tag: '하나 데이트',
        accent: '#ff7aa2',
        affection: { hana: 2 },
        next: 'date_hana_1'
      },
      {
        label: '세라와 해 질 녘 도서관 창가에서 비밀 이야기를 나눈다',
        tag: '세라 데이트',
        accent: '#9b8afb',
        affection: { sera: 2 },
        next: 'date_sera_1'
      },
      {
        label: '유즈와 마감 직전 베이커리에서 특별 디저트를 만든다',
        tag: '유즈 데이트',
        accent: '#f59e0b',
        affection: { yuzu: 2 },
        next: 'date_yuzu_1'
      },
      {
        label: '미오와 어스름한 천문대에서 첫 별을 기다린다',
        tag: '미오 데이트',
        accent: '#38bdf8',
        affection: { mio: 2 },
        next: 'date_mio_1'
      },
      {
        label: '린과 노을 아래 옥상 난간에서 솔직한 휴식을 보낸다',
        tag: '린 데이트',
        accent: '#f43f5e',
        affection: { rin: 2 },
        next: 'date_rin_1'
      },
      {
        label: '코코와 황혼빛이 스며드는 유리 온실을 산책한다',
        tag: '코코 데이트',
        accent: '#34d399',
        affection: { koko: 2 },
        next: 'date_koko_1'
      }
    ]
  },

  date_hana_1: {
    id: 'date_hana_1',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'rooftop_sunset',
    camera: { zoom: 1.12, panX: 0, panY: 2.5, bgBlur: 2.5 },
    characters: [
      { id: 'hana', expression: 'sad', position: 'center', focus: true }
    ],
    speaker: 'hana',
    text: '노을 바람에 핑크빛 머리카락이 흔들리는 옥상. 하나가 난간에 기대어 살짝 입술을 내밀었다.\n“있잖아… 너는 다른 애들이랑도 다정하니까, 가끔 내가 조금 욕심쟁이가 되는 기분이 들어.”',
    choices: [
      {
        label: '“그래도 내 하루의 시작과 끝엔 늘 하나가 있어.”',
        tag: '하나 ♡+4',
        accent: '#ff7aa2',
        affection: { hana: 4 },
        next: 'date_hana_2'
      },
      {
        label: '“질투하는 하나도 귀여운걸. 오늘 밤도 꼭 같이 있자.”',
        tag: '하나 ♡+3',
        accent: '#ff7aa2',
        affection: { hana: 3 },
        next: 'date_hana_2'
      }
    ]
  },
  date_hana_2: {
    id: 'date_hana_2',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'rooftop_sunset',
    camera: { zoom: 1.22, panX: 0, panY: 4, bgBlur: 4.5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'hana', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'hana',
    text: '하나는 눈가가 살짝 반짝이더니 환하게 웃으며 내 새끼손가락을 꼭 걸었다.\n“약속했어! 초롱불이 켜지면 제일 먼저 내 손을 잡아 주는 거야?”',
    next: 'ch4_festival_1'
  },

  date_sera_1: {
    id: 'date_sera_1',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'library_window',
    camera: { zoom: 1.12, panX: 0, panY: 2.5, bgBlur: 2.5 },
    characters: [
      { id: 'sera', expression: 'sad', position: 'center', focus: true }
    ],
    speaker: 'sera',
    text: '붉은 노을빛이 긴 그림자를 드리우는 도서관 창가. 세라가 책갈피를 만지작거리며 속삭였다.\n“원래 혼자 있는 시간이 편했는데… 요즘은 네가 없는 페이지가 조금 쓸쓸하게 느껴져.”',
    choices: [
      {
        label: '“이제 세라 옆자리는 내 지정석으로 해 줘.”',
        tag: '세라 ♡+4',
        accent: '#9b8afb',
        affection: { sera: 4 },
        next: 'date_sera_2'
      },
      {
        label: '“내가 그 빈 페이지를 따뜻한 이야기로 채워 줄게.”',
        tag: '세라 ♡+3',
        accent: '#9b8afb',
        affection: { sera: 3 },
        next: 'date_sera_2'
      }
    ]
  },
  date_sera_2: {
    id: 'date_sera_2',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'library_window',
    camera: { zoom: 1.22, panX: 0, panY: 4, bgBlur: 4.5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'sera', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'sera',
    text: '세라가 조심스레 내 소매 끝을 잡으며 고개를 끄덕였다.\n“…응. 오늘 밤 축제에서도 내 옆에 있어 줘. 놓치지 않도록.”',
    next: 'ch4_festival_1'
  },

  date_yuzu_1: {
    id: 'date_yuzu_1',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'sunlit_cafe',
    camera: { zoom: 1.12, panX: 0, panY: 2.5, bgBlur: 2.5 },
    fx: { type: 'blushAura', position: 'center' },
    characters: [
      { id: 'yuzu', expression: 'shy', position: 'center', focus: true }
    ],
    speaker: 'yuzu',
    text: '노을빛이 유리창을 물들이는 베이커리. 유즈가 작은 하트 모양 쿠키를 포장하며 볼을 붉혔다.\n“있지… 모두에게 디저트를 만들어 주지만, 이렇게 두근거리면서 구운 건 네가 처음이야.”',
    choices: [
      {
        label: '“세상에서 제일 소중한 쿠키네. 아껴 먹어야겠다.”',
        tag: '유즈 ♡+4',
        accent: '#f59e0b',
        affection: { yuzu: 4 },
        next: 'date_yuzu_2'
      },
      {
        label: '“유즈의 마음이 담겨서 어떤 보석보다 달콤해.”',
        tag: '유즈 ♡+3',
        accent: '#f59e0b',
        affection: { yuzu: 3 },
        next: 'date_yuzu_2'
      }
    ]
  },
  date_yuzu_2: {
    id: 'date_yuzu_2',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'sunlit_cafe',
    camera: { zoom: 1.22, panX: 0, panY: 4, bgBlur: 4.5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'yuzu', expression: 'excited', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'yuzu',
    text: '“헤헤, 진짜지?! 오늘 밤 축제 거리에서도 둘이서 달콤한 사과 사탕 나눠 먹자! 꼭이야!”',
    next: 'ch4_festival_1'
  },

  date_mio_1: {
    id: 'date_mio_1',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'starlight_observatory',
    camera: { zoom: 1.12, panX: 0, panY: 2.5, bgBlur: 2.5 },
    fx: { type: 'blushAura', position: 'center' },
    characters: [
      { id: 'mio', expression: 'shy', position: 'center', focus: true }
    ],
    speaker: 'mio',
    text: '어스름한 남빛 하늘에 첫 번째 별이 떠오른 천문대. 미오가 망원경에서 눈을 떼고 나를 바라보았다.\n“저기… 별은 멀리 있지만, 너는 손을 뻗으면 닿을 만큼 가까이에 있어서 너무 좋아.”',
    choices: [
      {
        label: '“언제든 미오가 손을 뻗으면 바로 잡아 줄게.”',
        tag: '미오 ♡+4',
        accent: '#38bdf8',
        affection: { mio: 4 },
        next: 'date_mio_2'
      },
      {
        label: '“오늘 밤엔 망원경 대신 서로의 눈을 더 오래 보자.”',
        tag: '미오 ♡+3',
        accent: '#38bdf8',
        affection: { mio: 3 },
        next: 'date_mio_2'
      }
    ]
  },
  date_mio_2: {
    id: 'date_mio_2',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'starlight_observatory',
    camera: { zoom: 1.22, panX: 0, panY: 4, bgBlur: 4.5 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'mio', expression: 'excited', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'mio',
    text: '“우와… 심장이 유성우처럼 반짝여! 밤이 깊어지면 꼭 다시 만나자, 내 소중한 별님.”',
    next: 'ch4_festival_1'
  },

  date_rin_1: {
    id: 'date_rin_1',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'rooftop_sunset',
    camera: { zoom: 1.12, panX: 0, panY: 2.5, bgBlur: 2.5 },
    characters: [
      { id: 'rin', expression: 'sad', position: 'center', focus: true }
    ],
    speaker: 'rin',
    text: '서류를 마치고 옥상으로 올라온 린이 붉은 리본을 매만지며 작게 한숨을 쉬었다.\n“다들 나를 완벽하다고 하지만… 사실 나도 가끔은 누군가에게 기대고 싶을 때가 있어. …너한테만 말하는 거야.”',
    choices: [
      {
        label: '“나한테는 언제든 기대도 돼. 솔직한 린이 제일 멋져.”',
        tag: '린 ♡+4',
        accent: '#f43f5e',
        affection: { rin: 4 },
        next: 'date_rin_2'
      },
      {
        label: '“지금처럼 둘이서 바람 쐬는 시간, 앞으로도 자주 만들자.”',
        tag: '린 ♡+3',
        accent: '#f43f5e',
        affection: { rin: 3 },
        next: 'date_rin_2'
      }
    ]
  },
  date_rin_2: {
    id: 'date_rin_2',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'rooftop_sunset',
    camera: { zoom: 1.22, panX: 0, panY: 4, bgBlur: 4.5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'rin', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'rin',
    text: '“흥… 네가 그렇게까지 말한다면, 오늘 밤 축제 순찰은 너랑 단둘이 도는 걸로 정할게. 늦지 마.”',
    next: 'ch4_festival_1'
  },

  date_koko_1: {
    id: 'date_koko_1',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'botanical_garden',
    camera: { zoom: 1.12, panX: 0, panY: 2.5, bgBlur: 2.5 },
    fx: { type: 'blushAura', position: 'center' },
    characters: [
      { id: 'koko', expression: 'shy', position: 'center', focus: true }
    ],
    speaker: 'koko',
    text: '황혼빛이 유리 지붕을 물들이는 온실. 코코가 캐모마일 한 송이를 내 가슴 주머니에 꽂아 주었다.\n“꽃들은 사랑받는 걸 안대요. …저도 당신과 함께 있으면 마음이 천천히 피어나는 기분이 들어요.”',
    choices: [
      {
        label: '“코코의 미소가 나한테도 매일 치유가 돼.”',
        tag: '코코 ♡+4',
        accent: '#34d399',
        affection: { koko: 4 },
        next: 'date_koko_2'
      },
      {
        label: '“이 캐모마일, 오늘 밤 내내 소중히 간직할게.”',
        tag: '코코 ♡+3',
        accent: '#34d399',
        affection: { koko: 3 },
        next: 'date_koko_2'
      }
    ]
  },
  date_koko_2: {
    id: 'date_koko_2',
    chapter: 'DATE EPISODE',
    time: '방과 후',
    scene: 'botanical_garden',
    camera: { zoom: 1.22, panX: 0, panY: 4, bgBlur: 4.5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'koko', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'koko',
    text: '“후훗… 감사해요. 초롱불이 환하게 켜지면, 그때 꼭 제 손을 잡아 주세요.”',
    next: 'ch4_festival_1'
  },

  // =========================================================================
  // CHAPTER 4: 초롱불 축제의 밤 & 멀티 엔딩 분기
  // =========================================================================
  ch4_festival_1: {
    id: 'ch4_festival_1',
    chapter: 'FINAL CHAPTER',
    time: '밤',
    scene: 'lantern_festival',
    camera: { zoom: 1.03, panX: 0, panY: 0, bgBlur: 1 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'hana', expression: 'smile', position: 'left', focus: true },
      { id: 'mio', expression: 'excited', position: 'right', focus: false }
    ],
    speaker: 'narrator',
    text: '어느새 밤하늘 아래 수백 개의 따뜻한 초롱불이 일제히 밝혀졌다.\n불꽃놀이가 터지기 직전, 마음속에 가장 선명하게 떠오른 얼굴을 향해 발걸음을 내디뎠다.',
    next: 'ch4_festival_choice'
  },
  ch4_festival_choice: {
    id: 'ch4_festival_choice',
    chapter: 'FINAL CHAPTER',
    time: '밤',
    scene: 'lantern_festival',
    camera: { zoom: 1.08, panX: 0, panY: 1.5, bgBlur: 2.5 },
    characters: [
      { id: 'hana', expression: 'blush', position: 'center', focus: true }
    ],
    speaker: 'narrator',
    text: '오늘 밤, 가장 소중한 마음을 전할 사람은…',
    choices: [
      {
        label: '하나에게 다가가 벚꽃빛 마음을 고백한다',
        tag: '하나 엔딩',
        accent: '#ff7aa2',
        affection: { hana: 2 },
        next: 'finale_hana'
      },
      {
        label: '세라에게 다가가 둘만의 이야기를 이어간다',
        tag: '세라 엔딩',
        accent: '#9b8afb',
        affection: { sera: 2 },
        next: 'finale_sera'
      },
      {
        label: '유즈와 함께 달콤한 불꽃놀이를 바라본다',
        tag: '유즈 엔딩',
        accent: '#f59e0b',
        affection: { yuzu: 2 },
        next: 'finale_yuzu'
      },
      {
        label: '미오와 함께 별빛 아래에서 손을 잡는다',
        tag: '미오 엔딩',
        accent: '#38bdf8',
        affection: { mio: 2 },
        next: 'finale_mio'
      },
      {
        label: '린에게 다가가 솔직한 진심을 건넨다',
        tag: '린 엔딩',
        accent: '#f43f5e',
        affection: { rin: 2 },
        next: 'finale_rin'
      },
      {
        label: '코코와 함께 꽃향기 가득한 밤을 약속한다',
        tag: '코코 엔딩',
        accent: '#34d399',
        affection: { koko: 2 },
        next: 'finale_koko'
      },
      {
        label: '여섯 명 모두와 함께 초롱불 아래에서 불꽃을 올려다본다',
        tag: '스페셜 / 운명 분기',
        accent: '#ffd166',
        next: 'finale_evaluate'
      }
    ]
  },

  finale_hana: {
    id: 'finale_hana',
    chapter: 'FINALE',
    time: '밤',
    scene: 'lantern_festival',
    camera: { zoom: 1.24, panX: 0, panY: 4.5, bgBlur: 5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'hana', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'hana',
    text: '“바보… 나도 똑같은 마음이었어. 불꽃보다 네 눈동자가 더 반짝여서, 오늘 밤은 평생 못 잊을 거야.”',
    forceEnding: 'ending_hana'
  },
  finale_sera: {
    id: 'finale_sera',
    chapter: 'FINALE',
    time: '밤',
    scene: 'lantern_festival',
    camera: { zoom: 1.24, panX: 0, panY: 4.5, bgBlur: 5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'sera', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'sera',
    text: '“…고마워. 내가 쓴 어떤 시보다 지금 이 순간이 훨씬 아름다워. 앞으로도 계속 내 곁에 있어 줘.”',
    forceEnding: 'ending_sera'
  },
  finale_yuzu: {
    id: 'finale_yuzu',
    chapter: 'FINALE',
    time: '밤',
    scene: 'lantern_festival',
    camera: { zoom: 1.24, panX: 0, panY: 4.5, bgBlur: 5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'yuzu', expression: 'excited', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'yuzu',
    text: '“에헤헤, 드디어 들었다! 내 마음은 이미 설탕보다 백 배는 더 달콤해졌어! 좋아해!”',
    forceEnding: 'ending_yuzu'
  },
  finale_mio: {
    id: 'finale_mio',
    chapter: 'FINALE',
    time: '밤',
    scene: 'starlight_observatory',
    camera: { zoom: 1.24, panX: 0, panY: 4.5, bgBlur: 5 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'mio', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'mio',
    text: '“저기 봐, 별똥별이 떨어졌어! …소원은 이미 이루어졌네. 네가 내 손을 잡아 줬으니까.”',
    forceEnding: 'ending_mio'
  },
  finale_rin: {
    id: 'finale_rin',
    chapter: 'FINALE',
    time: '밤',
    scene: 'lantern_festival',
    camera: { zoom: 1.24, panX: 0, panY: 4.5, bgBlur: 5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'rin', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'rin',
    text: '“정말… 너한테는 도무지 이길 수가 없네. 좋아해. 그러니까 이제 내 옆자리는 절대 비워 두지 마.”',
    forceEnding: 'ending_rin'
  },
  finale_koko: {
    id: 'finale_koko',
    chapter: 'FINALE',
    time: '밤',
    scene: 'lantern_festival',
    camera: { zoom: 1.24, panX: 0, panY: 4.5, bgBlur: 5 },
    fx: { type: 'hearts', position: 'center' },
    characters: [
      { id: 'koko', expression: 'blush', position: 'center', focus: true, bounce: true }
    ],
    speaker: 'koko',
    text: '“마음속에 피어난 이 꽃은 시들지 않을 거예요. 당신과 함께 걸어갈 내일이 너무 기다려져요.”',
    forceEnding: 'ending_koko'
  },
  finale_evaluate: {
    id: 'finale_evaluate',
    chapter: 'FINALE',
    time: '밤',
    scene: 'lantern_festival',
    camera: { zoom: 1.06, panX: 0, panY: 1, bgBlur: 2 },
    fx: { type: 'sparkles', position: 'center' },
    characters: [
      { id: 'hana', expression: 'excited', position: 'left', focus: true },
      { id: 'yuzu', expression: 'excited', position: 'right', focus: true }
    ],
    speaker: 'narrator',
    text: '밤하늘을 수놓는 거대한 불꽃 아래, 따뜻한 웃음소리가 초롱불 거리에 울려 퍼졌다.',
    endingRoute: true
  }
};
