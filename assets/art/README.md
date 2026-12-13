# 커스텀 비주얼 에셋 가이드 (`assets/art/`)

이 폴더에 이미지를 추가하면 코드 수정 없이 **자동으로 `.webp` -> `.png` 순으로 우선 로드**됩니다.  
파일이 없는 슬롯은 내장된 SD 미소녀/배경/엔딩 SVG 일러스트로 자연스럽게 폴백됩니다.

## 1. 캐릭터 일러스트 (`assets/art/characters/`)
- 경로 규칙: `assets/art/characters/<heroine_id>_<expression>.webp` (또는 `.png`)
- 권장 비율: 세로 구도 `3:4` 또는 `2:3` 투명 배경 (예: `900x1200`)
- 히로인 ID: `hana`, `sera`, `yuzu`, `mio`, `rin`, `koko`
- 표정 키(6종): `neutral`, `smile`, `blush`, `shy`, `excited`, `sad`
- 예시: `assets/art/characters/hana_smile.webp`, `assets/art/characters/sera_blush.png`

## 2. 배경 씬 (`assets/art/scenes/`)
- 경로 규칙: `assets/art/scenes/<scene_id>.webp` (또는 `.png`)
- 권장 비율: 가로 구도 `16:9` (예: `1920x1080`)
- 배경 ID:
  - `campus_gate` (벚꽃 교문)
  - `sunlit_cafe` (햇살 베이커리 카페)
  - `library_window` (도서관 창가)
  - `botanical_garden` (유리 온실 정원)
  - `rooftop_sunset` (노을 진 옥상)
  - `student_council` (학생회실)
  - `lantern_festival` (초롱불 축제 거리)
  - `starlight_observatory` (별빛 천문대)

## 3. 엔딩 CG (`assets/art/endings/`)
- 경로 규칙: `assets/art/endings/<ending_id>.webp` (또는 `.png`)
- 권장 비율: 가로 구도 `16:9` (예: `1920x1080`)
- 엔딩 ID:
  - `ending_hana`, `ending_sera`, `ending_yuzu`, `ending_mio`, `ending_rin`, `ending_koko`
  - `ending_harmony` (스페셜 하모니 엔딩)
  - `ending_tomorrow` (잔잔한 내일 엔딩)
