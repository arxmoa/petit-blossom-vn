export const SCENES = {
  campus_gate: {
    id: 'campus_gate',
    name: '벚꽃 교문',
    timeLabel: '아침',
    description: '연분홍 벚꽃잎이 바람에 흩날리는 학원의 정문.',
    lighting: 'radial-gradient(circle at 75% 20%, rgba(255, 224, 236, 0.72), rgba(255, 180, 210, 0.14) 60%, transparent 100%)',
    particleType: 'petal',
    palette: ['#ffd6e7', '#ffeef5', '#9ec5fe', '#ff9ec2']
  },
  sunlit_cafe: {
    id: 'sunlit_cafe',
    name: '햇살 베이커리 카페',
    timeLabel: '오전',
    description: '버터 향기와 따뜻한 햇살이 유리창 너머로 쏟아지는 아담한 베이커리.',
    lighting: 'radial-gradient(circle at 30% 25%, rgba(255, 234, 178, 0.75), rgba(255, 190, 120, 0.18) 62%, transparent 100%)',
    particleType: 'sparkle',
    palette: ['#ffe7b8', '#fff4dc', '#d99b66', '#fb7185']
  },
  library_window: {
    id: 'library_window',
    name: '도서관 창가',
    timeLabel: '오전',
    description: '오래된 책 내음과 은은한 빛기둥이 내려앉는 조용한 창가 열람실.',
    lighting: 'radial-gradient(circle at 80% 18%, rgba(226, 220, 255, 0.65), rgba(167, 139, 250, 0.15) 60%, transparent 100%)',
    particleType: 'sparkle',
    palette: ['#d8d4ff', '#f2efff', '#6d5ea8', '#a78bfa']
  },
  botanical_garden: {
    id: 'botanical_garden',
    name: '유리 온실 정원',
    timeLabel: '오후',
    description: '투명한 유리 돔 아래로 싱그러운 초록과 흰 꽃들이 피어난 비밀 온실.',
    lighting: 'radial-gradient(circle at 50% 15%, rgba(209, 250, 229, 0.72), rgba(110, 231, 183, 0.18) 60%, transparent 100%)',
    particleType: 'petal',
    palette: ['#ccf5e4', '#effdf7', '#5ec79d', '#98e6c6']
  },
  student_council: {
    id: 'student_council',
    name: '학생회실',
    timeLabel: '오후',
    description: '깔끔히 정돈된 책상과 붉은 커튼 너머로 오후 햇빛이 스며드는 공간.',
    lighting: 'radial-gradient(circle at 72% 22%, rgba(255, 214, 222, 0.62), rgba(244, 63, 94, 0.14) 58%, transparent 100%)',
    particleType: 'sparkle',
    palette: ['#ffd9e0', '#fff0f3', '#8c3b56', '#f43f5e']
  },
  rooftop_sunset: {
    id: 'rooftop_sunset',
    name: '노을 진 옥상',
    timeLabel: '방과 후',
    description: '복숭아빛과 보랏빛이 겹쳐지는 하늘 아래 바람이 머무는 학교 옥상.',
    lighting: 'radial-gradient(circle at 50% 25%, rgba(255, 180, 140, 0.76), rgba(255, 122, 162, 0.25) 62%, transparent 100%)',
    particleType: 'petal',
    palette: ['#ff9a8b', '#ffd3b6', '#7b5ea7', '#ff7aa2']
  },
  lantern_festival: {
    id: 'lantern_festival',
    name: '초롱불 축제 거리',
    timeLabel: '밤',
    description: '따뜻한 등불과 불꽃놀이가 밤하늘을 수놓는 학원제 전야 거리.',
    lighting: 'radial-gradient(circle at 50% 35%, rgba(255, 214, 130, 0.68), rgba(255, 122, 162, 0.2) 60%, transparent 100%)',
    particleType: 'sparkle',
    palette: ['#24193d', '#4c2c69', '#ffd166', '#ff7aa2']
  },
  starlight_observatory: {
    id: 'starlight_observatory',
    name: '별빛 천문대',
    timeLabel: '밤',
    description: '은하수가 바로 손에 닿을 듯 펼쳐지는 돔 천문대의 밤하늘.',
    lighting: 'radial-gradient(circle at 50% 20%, rgba(150, 220, 255, 0.62), rgba(99, 102, 241, 0.2) 62%, transparent 100%)',
    particleType: 'star',
    palette: ['#0f172a', '#1e2952', '#7dd3fc', '#c4b5fd']
  }
};

export const SCENE_LIST = Object.values(SCENES);
