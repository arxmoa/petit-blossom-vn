# Petit Blossom — 실제 일러스트 중심 2.5D 하이브리드 비주얼 노벨

> **실제 PNG/WebP SD 일러스트와 로컬 드래그앤드롭 실시간 테스트**에 최적화된 Zero-Build ESM 비주얼 노벨 연애 시뮬레이션입니다.  
> 어색한 기하학 SVG 캐릭터·배경 생성 코드를 완전히 걷어내고, **깔끔한 에셋 슬롯 + 즉시 드래그앤드롭 핫리로딩 + 5단 깊이(2.5D) 애니메이션풍 스테이지**로 재구성했습니다.

---

## 주요 특징

### 1. 실제 PNG/WebP 우선 로드 & 깔끔한 슬롯 설계
- **캐릭터 일러스트**: `assets/art/characters/<id>_<expression>.webp` (및 `.png`)
  - 특정 표정 이미지가 아직 없더라도 해당 히로인의 기본 이미지(`<id>_neutral.webp/.png`)가 있으면 자동으로 이어받아 끊김 없이 표시합니다.
  - 이미지가 전혀 없는 슬롯은 기하학 도형 인형 대신 **깔끔한 애니풍 유리 슬롯 카드**(예상 파일명·외형 포인트 안내)로 표시됩니다.
- **배경 씬**: `assets/art/scenes/<scene_id>.webp` (및 `.png`, 없을 시 분위기 그라데이션 백드롭)
- **엔딩 CG**: `assets/art/endings/<ending_id>.webp` (및 `.png`)

### 2. 브라우저 드래그앤드롭 실시간 프리뷰 (`localAssetStore` + `DropPreviewController`)
- 탐색기에서 생성한 `.png` / `.webp` 이미지를 브라우저 창 아무 곳에나 **드래그앤드롭**하거나 상단 **`📂 에셋`** 버튼으로 선택해 즉시 적용할 수 있습니다.
- **파일명 자동 매칭:** `hana_smile.webp`, `sera.png`, `campus_gate.webp`, `ending_hana.png`처럼 규칙에 맞는 파일을 여러 장 한꺼번에 드롭하면 각 슬롯에 자동 매핑됩니다.
- **임의 파일명 즉시 지정:** `ComfyUI_00042_.png` 같은 일반 파일명을 드롭해도 상단 퀵 지정 바에서 현재 발화 캐릭터·현재 배경·현재 엔딩 CG에 1클릭으로 얹어 구도와 조명을 바로 확인할 수 있습니다.
- 적용된 테스트 이미지는 브라우저 `IndexedDB`에 유지되며, 좌측 하단 **`초기화`** 버튼으로 언제든 비울 수 있습니다.

### 3. 5단 깊이(2.5D) 애니메이션풍 스테이지 & 2.5D 디렉터 스튜디오
1. **`bg-far`**: 배경 씬 + 크로스페이드 + 랙 포커스 블러
2. **`lighting-mid`**: 시간대별 빛기둥(God-ray) & 소프트 블룸
3. **`character-stage`**: 호흡·미세 틸트·씬 조명과 자동 동기화된 색온도·림라이트
4. **`fx-overlay`**: 실제 PNG/WebP 캐릭터 위에서 동작하는 감정 이펙트(하트, 반짝임, 홍조 오라, 땀방울, 깜짝)
5. **`fg-atmosphere`**: 전경 보케·벚꽃잎·별빛·초롱불 Canvas 2D 파티클(`document.hidden` 시 자동 일시정지) + 비네트

---

## 실행 및 검증 (Zero-Build ESM)

```bash
# 1. 무결성 검증
node scripts/verify.mjs

# 2. 빌드 없이 정적 서버로 실행
npx serve .
# 또는
python -m http.server 8080
```

자세한 파일명 규칙은 `assets/art/README.md`를 참고하세요.
