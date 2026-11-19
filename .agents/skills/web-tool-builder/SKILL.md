---
name: web-tool-builder
description: >-
  Use this skill when creating a new interactive web calculator/tool, improving calculator UX,
  modifying client-side JavaScript or CSS in mvp/, refactoring src/site/ pages, or running
  live browser runtime smoke verification on localhost:3005.
---

# Web Tool Builder Skill (PayTaxHub)

PayTaxHub에서 새로운 웹 계산기·시뮬레이터를 제작하거나 기존 도구의 UX·UI·클라이언트 로직을 개선할 때 따르는 실행 런북입니다.

## 1. 웹 툴 UX & 디자인 시스템 기준
- **Above-the-Fold 우선:** 첫 화면(데스크톱 1280px, 모바일 390px)에서 입력 폼과 핵심 결과(Verdict 헤더)가 즉시 보이고, 입력 즉시 결과가 갱신되어야 한다.
- **테마 토큰 (`mvp/styles.css`):** Bright Paper Ledger 테마를 유지한다 (`--bg-page: #faf9f5`, `--bg-card: #ffffff`, `--primary: #0d7a5f`, `1px solid` 정밀 그리드). 과도한 그라데이션·대형 블러 그림자·둥근 알약 배지 남발을 피한다.
- **타이포그래피·숫자 정렬:**
  - 한국어 컨테이너: `word-break: keep-all; overflow-wrap: break-word;`, 제목 `text-wrap: balance;`, 본문 `text-wrap: pretty;`, 행간 단위 없는 숫자(`1.6~1.7`), `font-synthesis: none;`.
  - 숫자·금액 테이블·KPI: `font-variant-numeric: tabular-nums;`.
  - 버튼·카드에는 고정 `height` + `overflow: hidden` 대신 `min-height`와 `padding`을 사용한다.
- **모바일 숫자 입력 (`inputmode`):**
  - 정수 금액·일수(`step`이 정수이거나 없음): `inputmode="numeric"`.
  - 소수점 비율·요율(`step="0.1"`, `step="0.5"`, `step="0.01"` 등): 반드시 `inputmode="decimal"`을 사용한다. (`numeric`은 iOS Safari에서 소수점 키를 숨긴다.)
- **입력 보조 & UI 카피:**
  - 큰 금액 입력창 라벨 옆에 읽기 쉬운 단위 보조 표시(`5,000만원`, `$95K`)와 프리셋 칩 활성(`.active`) 동기화를 제공한다.
  - 실행 버튼은 명확한 동작형(`[계산하기]`, `[역산하기]`, `[초기화]`, `[CSV 저장]`), 모달 닫기는 `[취소]` 대신 `[닫기]`를 사용한다.
  - 입력 오류 안내는 해결책 중심 긍정형으로 작성한다.
- **계산기 결과 바이럴·내보내기 루프:**
  - `kind: "tool"` 페이지는 결과 영역에 공유 퍼머링크 복사(`#copyShareBtn`), 마크다운 리포트 복사(`#copyMarkdownBtn`, 하단 `> Powered by [PayTaxHub](URL)` 포함), 필요 시 UTF-8 BOM(`\uFEFF`) CSV 내보내기를 제공한다.
  - 페이지 로드 시 `location.search` 쿼리 파라미터에서 입력 상태를 복원한다.
  - 영문 로케일(`/`, `/en-us/`, `/en-kr/`)의 마크다운·CSV 출력에는 한글이 단 한 글자도 섞이면 안 된다.
- **AdSense CLS 0 유지:** 광고 슬롯은 고정 `min-height` + `contain: layout;`을 유지하고, 승인·배치 전 임의의 회색 더미 박스를 노출하지 않는다.

## 2. 신규 웹 툴 추가 체크리스트
1. **순수 계산 엔진 (`src/core/{kr,us,global}/`):** DOM 의존성 없는 순수 ES 모듈로 작성하고 `.agent/SPEC.md`에 법정 상수·수식을 기록한다.
2. **수학 프로브 (`scripts/probe.mjs`):** 경계값, 절사/반올림, 공유 쿼리 왕복, CSV BOM(해당 시) 검증 케이스를 추가한다.
3. **페이지 등록 (`src/site/` + `scripts/build.mjs`):**
   - `route`, `kind: "tool"`, `lang`, `silo`, `title`, `description`, `jsonLd`, `mainInner`를 정의한다.
   - 빠른 프로토타이핑 단계에서는 `status: "draft"`를 지정하면 `noindex` 처리 및 `sitemap.xml` 제외 상태에서 기술·보안·수식 게이트만 통과시키며 UX를 먼저 완성할 수 있다. 배포 직전에 `status: "published"`(또는 필드 생략)로 전환한다.
   - `scripts/build.mjs`가 `.agent/route_manifest.json`을 자동 생성하므로 `audit.mjs`·`similarity.mjs`에 경로를 수동 하드코딩할 필요가 없다.
4. **클라이언트 컨트롤러 (`mvp/app.js` 또는 `mvp/` 하위 모듈):**
   - `textContent`, `createElement`, `replaceChildren` 등 안전한 DOM API만 사용한다(`innerHTML`/`eval` 금지).
   - 초기 SSR HTML KPI 수치가 엔진 기본 입력 산출값과 일치하는지 확인한다.
5. **빌드 & 정적 게이트:** `npm run build && npm test` 통과를 확인한다.

## 3. 실브라우저 런타임 스모크 검증 (UI·JS·CSS 변경 시 필수)
정적 테스트(`npm test`)는 브라우저 런타임 예외나 레이아웃 깨짐을 잡지 못하므로, UI·JS·CSS를 수정한 경우 아래 절차로 실제 렌더링을 검증한다.

1. `npm run serve`를 백그라운드 데몬(`IsDaemon: true`)으로 실행해 `http://localhost:3005`를 띄운다.
2. `browser` 서브에이전트(Chrome DevTools)로 변경된 라우트를 열어 다음 4가지를 확인한다.
   - 콘솔 에러(console error) 및 미처리 예외(uncaught pageerror) **0건**.
   - 프리셋 클릭 또는 숫자 입력 변경 시 핵심 KPI·Verdict 수치가 `NaN`/`undefined` 없이 즉시 갱신됨.
   - 공유 링크 쿼리 파라미터(`?salary=...` 등)로 접속 시 입력값과 결과가 정상 복원됨.
   - 데스크톱(`1280×800`)과 모바일(`390×844`) 뷰포트에서 가로 스크롤(`scrollWidth > innerWidth`) 없음 및 헤더·입력창 겹침 없음.
3. 검증이 끝나면 백그라운드 `serve` 프로세스를 `manage_task`의 `kill`로 종료한다.
