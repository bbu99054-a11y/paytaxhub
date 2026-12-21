---
name: ymyl-seo-copy
description: >-
  Use this skill when writing or editing YMYL tax guides, landing page editorial copy,
  FAQ sections, Schema.org JSON-LD markup, hreflang/canonical tags, or AdSense/SEO compliance content.
---

# YMYL SEO & Editorial Copy Skill (PayTaxHub)

세무·노무·건강보험(YMYL) 계산기 본문과 가이드 문서를 작성할 때 검색 가시성(SEO·GEO·AEO), 금융 도메인 신뢰도(E-E-A-T), 그리고 2027 Google AdSense의 탈(脫)템플릿 고유 가치 기준을 동시에 만족시키기 위한 규격입니다.

## 1. 페이지 유형별 필수 구성 (`published` 기준)
- **계산기 (`kind: "tool"`):**
  - 상단 라이브 시뮬레이터(Above the Fold, 2026–2027 연도 토글) + AEO 두괄식 정의 요약 박스 + 사용 가이드 + 실측 수치 비교 테이블 + 인라인 SVG 도표 + FAQ 아코디언(`<details>`, 최소 3개) + 1-Hop 연관 링크(`.crawl-mesh-grid`) + YMYL 면책조항.
  - Schema.org JSON-LD: `WebApplication` (`Offer` 포함) + `FAQPage`.
- **가이드 허브 (`kind: "guide_hub"`):**
  - Schema.org JSON-LD: `CollectionPage` + `BreadcrumbList` + `FAQPage` (`WebApplication` 삽입 금지).
- **심층 가이드 (`kind: "guide"`):**
  - 상단 브레드크럼 + 실명 작성·검산 바이라인(`유영무` / `Youngmu Yu`) + 최종 법령 검수일 + AEO 핵심 요약 박스 + **비정형 에디토리얼 본문(4종 로테이션 중 택 1)** + 시각 자료(인라인 SVG 또는 증거 캡처 `<figure>`) + 실측 비교 테이블 + FAQ + `.crawl-mesh-grid` + YMYL 면책조항.
  - Schema.org JSON-LD: `Article` (`author.@type: "Person"`) + `BreadcrumbList` + `FAQPage` (`WebApplication` 삽입 금지).

## 2. 탈(脫)AI 문체 & 4종 비정형 레이아웃 로테이션 (필수)
모든 가이드가 `3단계 가이드 → 표 2개 → FAQ 3개`의 동일한 골격을 복제하면 자동 품질 분류기가 AI 대량생성 템플릿으로 오인합니다. 신규 가이드는 아래 4종 레이아웃 중 직전 발행 글과 **다른 유형**을 교대 채택합니다.
- **Type A · 영수증·케이스 해부형:** `.case-receipt-grid`로 3개 소득 유형별 실측 결과를 상단 카드로 제시한 뒤 원인 수식을 역추적.
- **Type B · 오해 vs 법령 원문 대조형:** `.myth-fact-box`로 커뮤니티·블로그에서 흔한 오해 3건을 법령 조문·시행령 근거로 팩트체크.
- **Type C · 신고 서식·화면 매핑 워크스루형:** 홈택스·IRS Form W-4/1040-ES의 실제 입력 칸·항목 번호를 순서대로 짚어주는 실무 매뉴얼 + 공개 서식 캡처.
- **Type D · 제도 변경 전후 충격 시뮬레이션형:** 2026 vs 2027 개정 전후 분기점·손익분기점 비교표 + 인라인 SVG 비교 차트.

### AI 티 제거 금지어·문체 규칙
- **금지 어미·상투어:** 국문 `~인 셈이죠`, `~하는 원리죠`, `~구조인 셈이죠`, `~하더라고요`, `~잖아요?`, `결론부터 말씀드리면`, `한눈에 알아보겠습니다`; 영문 `In today's fast-paced world`, `Navigating the complex landscape`, `delve into`, `comprehensive guide`, `game-changer`.
- **실무 검산 문체:** 장식 이모지 남발을 피하고, 실제 계산기에서 돌려본 구체적 경계 숫자(예: 연 4,800만 강사가 `-184,140원 환급 → +343,860원 추납`으로 뒤집히는 지점)와 거래처·홈택스 현장에서 터지는 실수 사례를 직접 서술합니다.
- 문장 길이에 변화를 주되, 독자가 숫자와 법령 조건을 3초 안에 스캔할 수 있게 표·카드·단문 결론을 배치합니다. 국문에서는 영어 엠대시(`—`) 대신 가운뎃점(`·`)이나 쉼표를 사용합니다.

## 3. 저작권 안전한 증거자료 캡처 규격 (`mvp/assets/guides/`)
텍스트만 나열된 페이지의 취약점을 없애기 위해 신규 가이드마다 **최소 1개의 인라인 SVG 도표 또는 로컬 증거 캡처 이미지**를 포함합니다.
- **허용 캡처 출처 (저작권 안전):**
  1. **자체 PayTaxHub 시뮬레이터 실측 화면** (`localhost:3005`에서 실제 입력값 세팅 후 캡처)
  2. **대한민국 법령·공공누리 제1유형 공개 문서** (`law.go.kr` 법조문 화면, `nts.go.kr`·`nhis.or.kr`·`moel.go.kr` 공개 보도자료/고시표)
  3. **미국 연방정부 Public Domain 문서** (`irs.gov` Rev. Proc. / Form W-4 / Form 1040-ES PDF, `ssa.gov` Wage Base 공표 페이지)
  - 민간 블로그·뉴스·유료 SaaS UI 무단 캡처 절대 금지.
- **기술·CLS 0 규격:** `mvp/assets/guides/<slug>-<desc>.png` (또는 `.webp`)로 저장, 폭 `1200px` 이하·용량 `200KB` 이하 유지, `<figure class="evidence-figure">` 내부에 명시적 `width`, `height`, `loading="lazy"`, 수치가 담긴 서술형 `alt`, `<figcaption>`(출처·검증 일자 명시)을 필수 기재합니다.

## 4. AEO · GEO · pSEO 정량 기준 & YMYL 기술 규칙
- **AEO 첫 문단:** 질문에 대한 직접 답을 국문 120~200자(영문 40~60단어)로 `.aeo-summary-box`에 배치.
- **텍스트 볼륨 & 고유율:** 발행 페이지 최소 분량 국문 순수 텍스트 1,800자 이상, 영문 450단어·1,800자 이상. 동일 실로 내 2-gram 자카드 유사도 40% 이하(고유 정보 비율 60% 이상) 유지.
- **1차 공신력 출처 링크:** 모든 도구·가이드에 최소 1개 이상의 정부·법령 1차 출처(`law.go.kr`, `nts.go.kr`, `hometax.go.kr`, `nhis.or.kr`, `moel.go.kr`, `irs.gov`, `ssa.gov`, `gov.uk`)를 연결하고 반드시 `rel="noopener noreferrer"` 부여.
- **언어 격리 & Hreflang:** 각 국가 실로(`/`, `/en-us/`, `/en-kr/`, `/ko-kr/`)는 내비게이션·크롤 메쉬·푸터를 해당 언어권 내부로 격리하며, `about.html`·`methodology/`·`changelog/` 3쌍만 상호 `hreflang` 동기화. `ko-KR`·`en` 본문에 한자(CJK) 오타나 마크다운 원시 볼드(`**...**`) 노출 금지.
