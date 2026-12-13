export const SCENES = {
  campus_gate: {
    id: 'campus_gate',
    name: '벚꽃 교문',
    timeLabel: '아침',
    description: '투명한 아침 햇살과 연분홍 벚꽃잎이 바람에 흩날리는 학원의 정문.',
    particleType: 'petal',
    palette: ['#a9d6ff', '#ffe2ef', '#fff4f8', '#ff8fb8'],
    lightingPreset: {
      id: 'morning_sakura',
      label: '아침 벚꽃 햇살',
      godRay: 'linear-gradient(122deg, rgba(255, 245, 232, 0.42) 0%, rgba(255, 214, 232, 0.18) 38%, transparent 66%)',
      bloom: 'radial-gradient(circle at 76% 18%, rgba(255, 244, 235, 0.72), rgba(255, 192, 220, 0.2) 55%, transparent 100%)',
      vignette: 'radial-gradient(ellipse at 50% 45%, transparent 50%, rgba(62, 32, 66, 0.34) 100%)',
      charFilter: 'brightness(1.03) saturate(1.04)',
      rimColor: 'rgba(255, 218, 234, 0.72)',
      rimOpacity: 0.42
    }
  },
  sunlit_cafe: {
    id: 'sunlit_cafe',
    name: '햇살 베이커리 카페',
    timeLabel: '오전',
    description: '버터 향기와 따뜻한 앰버빛 햇살이 유리창 너머로 쏟아지는 아담한 베이커리.',
    particleType: 'dust',
    palette: ['#ffd99e', '#fff3d6', '#c98856', '#ff9aa2'],
    lightingPreset: {
      id: 'amber_cafe',
      label: '따뜻한 앰버 햇살',
      godRay: 'linear-gradient(115deg, rgba(255, 236, 178, 0.5) 8%, rgba(255, 206, 130, 0.18) 44%, transparent 72%)',
      bloom: 'radial-gradient(circle at 28% 22%, rgba(255, 236, 184, 0.78), rgba(255, 184, 108, 0.22) 58%, transparent 100%)',
      vignette: 'radial-gradient(ellipse at 50% 45%, transparent 48%, rgba(56, 30, 18, 0.42) 100%)',
      charFilter: 'sepia(0.08) saturate(1.08) brightness(1.02)',
      rimColor: 'rgba(255, 214, 138, 0.76)',
      rimOpacity: 0.48
    }
  },
  library_window: {
    id: 'library_window',
    name: '도서관 창가',
    timeLabel: '오전',
    description: '오래된 책 내음과 은은한 창가 역광이 내려앉는 조용한 열람실.',
    particleType: 'dust',
    palette: ['#c8c6ff', '#f0edff', '#6a5aa6', '#b794f4'],
    lightingPreset: {
      id: 'library_backlight',
      label: '창가 라벤더 역광',
      godRay: 'linear-gradient(132deg, rgba(236, 232, 255, 0.44) 5%, rgba(186, 168, 255, 0.16) 45%, transparent 72%)',
      bloom: 'radial-gradient(circle at 50% 24%, rgba(242, 238, 255, 0.74), rgba(167, 139, 250, 0.22) 56%, transparent 100%)',
      vignette: 'radial-gradient(ellipse at 50% 45%, transparent 46%, rgba(24, 18, 52, 0.5) 100%)',
      charFilter: 'contrast(1.03) saturate(0.98) brightness(1.01)',
      rimColor: 'rgba(218, 206, 255, 0.78)',
      rimOpacity: 0.46
    }
  },
  botanical_garden: {
    id: 'botanical_garden',
    name: '유리 온실 정원',
    timeLabel: '오후',
    description: '투명한 유리 돔 아래로 에메랄드빛 나뭇잎과 흰 꽃들이 피어난 비밀 온실.',
    particleType: 'petal',
    palette: ['#bdf2de', '#eefdf7', '#4eb88e', '#8ce6c0'],
    lightingPreset: {
      id: 'emerald_greenhouse',
      label: '온실 에메랄드 빛',
      godRay: 'linear-gradient(160deg, rgba(232, 255, 244, 0.48) 0%, rgba(134, 239, 192, 0.18) 48%, transparent 76%)',
      bloom: 'radial-gradient(circle at 50% 16%, rgba(224, 255, 240, 0.76), rgba(94, 234, 182, 0.2) 58%, transparent 100%)',
      vignette: 'radial-gradient(ellipse at 50% 45%, transparent 48%, rgba(16, 46, 38, 0.4) 100%)',
      charFilter: 'brightness(1.03) saturate(1.04)',
      rimColor: 'rgba(182, 255, 224, 0.72)',
      rimOpacity: 0.42
    }
  },
  student_council: {
    id: 'student_council',
    name: '학생회실',
    timeLabel: '오후',
    description: '붉은 커튼 너머로 오후의 부드러운 사광이 스며드는 정돈된 학생회실.',
    particleType: 'dust',
    palette: ['#ffcdd8', '#fff0f4', '#863653', '#f43f5e'],
    lightingPreset: {
      id: 'rose_afternoon',
      label: '오후 로즈 사광',
      godRay: 'linear-gradient(125deg, rgba(255, 224, 232, 0.46) 6%, rgba(244, 114, 152, 0.16) 44%, transparent 70%)',
      bloom: 'radial-gradient(circle at 68% 22%, rgba(255, 226, 234, 0.7), rgba(244, 63, 94, 0.18) 58%, transparent 100%)',
      vignette: 'radial-gradient(ellipse at 50% 45%, transparent 46%, rgba(44, 14, 28, 0.46) 100%)',
      charFilter: 'contrast(1.04) saturate(1.03)',
      rimColor: 'rgba(255, 190, 206, 0.74)',
      rimOpacity: 0.44
    }
  },
  rooftop_sunset: {
    id: 'rooftop_sunset',
    name: '노을 진 옥상',
    timeLabel: '방과 후',
    description: '마젠타와 피치빛이 겹쳐지는 황혼 아래 바람이 머무는 학교 옥상.',
    particleType: 'petal',
    palette: ['#6d4c8c', '#ff8b8b', '#ffd29d', '#ff6e9c'],
    lightingPreset: {
      id: 'sunset_rim',
      label: '황혼 오렌지 림라이트',
      godRay: 'linear-gradient(180deg, rgba(255, 174, 128, 0.24) 0%, rgba(255, 122, 168, 0.34) 52%, transparent 86%)',
      bloom: 'radial-gradient(circle at 50% 46%, rgba(255, 206, 150, 0.8), rgba(255, 112, 158, 0.26) 56%, transparent 100%)',
      vignette: 'radial-gradient(ellipse at 50% 45%, transparent 44%, rgba(36, 14, 42, 0.56) 100%)',
      charFilter: 'sepia(0.14) saturate(1.16) hue-rotate(-5deg) contrast(1.04)',
      rimColor: 'rgba(255, 164, 108, 0.92)',
      rimOpacity: 0.62
    }
  },
  lantern_festival: {
    id: 'lantern_festival',
    name: '초롱불 축제 거리',
    timeLabel: '밤',
    description: '네온 골드빛 초롱불과 불꽃놀이가 밤하늘을 수놓는 학원제 전야 거리.',
    particleType: 'lantern',
    palette: ['#181030', '#3d215e', '#ffcf6b', '#ff6fa5'],
    lightingPreset: {
      id: 'festival_bokeh',
      label: '축제 골드 보케',
      godRay: 'radial-gradient(circle at 50% 24%, rgba(255, 214, 120, 0.4), transparent 62%)',
      bloom: 'radial-gradient(circle at 50% 40%, rgba(255, 198, 106, 0.52), rgba(255, 108, 162, 0.24) 55%, transparent 100%)',
      vignette: 'radial-gradient(ellipse at 50% 45%, transparent 42%, rgba(12, 6, 26, 0.68) 100%)',
      charFilter: 'brightness(0.97) contrast(1.06) saturate(1.12)',
      rimColor: 'rgba(255, 206, 112, 0.88)',
      rimOpacity: 0.58
    }
  },
  starlight_observatory: {
    id: 'starlight_observatory',
    name: '별빛 천문대',
    timeLabel: '밤',
    description: '은하수와 시안빛 별무리가 손에 닿을 듯 펼쳐지는 돔 천문대의 밤하늘.',
    particleType: 'star',
    palette: ['#091026', '#182854', '#72d4ff', '#c4b5fd'],
    lightingPreset: {
      id: 'starlight_cyan',
      label: '천문대 은하수 글로우',
      godRay: 'linear-gradient(140deg, rgba(125, 211, 252, 0.34) 0%, rgba(167, 139, 250, 0.2) 48%, transparent 74%)',
      bloom: 'radial-gradient(circle at 52% 24%, rgba(142, 224, 255, 0.62), rgba(99, 102, 241, 0.24) 58%, transparent 100%)',
      vignette: 'radial-gradient(ellipse at 50% 45%, transparent 42%, rgba(6, 10, 28, 0.68) 100%)',
      charFilter: 'brightness(0.96) contrast(1.06) saturate(1.05) hue-rotate(4deg)',
      rimColor: 'rgba(128, 222, 255, 0.88)',
      rimOpacity: 0.58
    }
  }
};

export const SCENE_LIST = Object.values(SCENES);
