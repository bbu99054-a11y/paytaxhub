---
name: ymyl-seo-copy
description: >-
  Use this skill when writing or editing YMYL tax guides, landing page editorial copy,
  FAQ sections, Schema.org JSON-LD markup, hreflang/canonical tags, or AdSense/SEO compliance content.
---

# YMYL SEO & Editorial Copy Skill (PayTaxHub)

세무·노무·건강보험(YMYL) 계산기 본문과 가이드 문서를 작성할 때 검색 가시성(SEO·GEO·AEO)과 금융 도메인 신뢰도(E-E-A-T)를 동시에 만족시키기 위한 기준입니다.

## 1. 페이지 유형별 필수 구성 (`published` 기준)
- **계산기 (`kind: "tool"`):**
  - 상단 라이브 시뮬레이터(Above the Fold) + AEO 두괄식 정의 요약 박스 + 3단계 사용 가이드 + 실측 수치 비교 테이블 + FAQ 아코디언(`<details>`, 최소 3개) + 1-Hop 연관 링크(`.crawl-mesh-grid`) + YMYL 면책조항.
  - Schema.org JSON-LD: `WebApplication` (`Offer` 포함) + `FAQPage`.
- **가이드 허브 (`kind: "guide_hub"`):**
  - Schema.org JSON-LD: `CollectionPage` + `BreadcrumbList` + `FAQPage` (`WebApplication` 삽입 금지).
- **심층 가이드 (`kind: "guide"`):**
  - 상단 브레드크럼 + 최종 법령 검수일 바이라인 + AEO 핵심 요약 박스 + 실측 비교 테이블 + FAQ + `.crawl-mesh-grid` + YMYL 면책조항.
  - Schema.org JSON-LD: `Article` + `BreadcrumbList` + `FAQPage` (`WebApplication` 삽입 금지).
  - 계산기가 없는 순수 가이드에 계산기 전용 `copyShareBtn`/`copyMarkdownBtn`을 억지로 넣을 필요는 없다(선택 사항).

## 2. AEO · GEO · pSEO 정량 기준
- **AEO 첫 문단:** 질문에 대한 직접 답을 국문 120~200자(영문 40~60단어)로 두괄식 요약 박스(`.aeo-summary-box`)에 배치한다.
- **GEO 인용 구조:** AI 검색 엔진이 정확히 인용할 수 있도록 세율 구간표·공제 한도표·업종별 경비율 비교표를 HTML `<table>`로 제공한다. 차트·게이지 아래에는 핵심 수치 결론을 1~2문장 텍스트로 병기한다.
- **텍스트 볼륨 & 고유율 (Scaled Content Abuse 방어):**
  - 발행(`published`) 페이지 최소 분량: 국문 순수 텍스트 1,800자 이상, 영문 450단어 및 1,800자 이상.
  - 동일 실로(`ko-kr`, `en-us` 등) 내 페이지 간 2-gram 자카드 유사도 40% 이하(고유 정보 비율 60% 이상) 유지. 단순 숫자 치환형 공장 페이지를 만들지 않는다.

## 3. YMYL 신뢰성 & 기술 SEO 규칙
- **1차 공신력 출처 링크:** 모든 도구·가이드에 최소 1개 이상의 정부·법령 1차 출처(`law.go.kr`, `nts.go.kr`, `hometax.go.kr`, `nhis.or.kr`, `moel.go.kr`, `irs.gov`, `ssa.gov`, `gov.uk`)를 연결하고 반드시 `rel="noopener noreferrer"`를 부여한다.
- **면책조항 & 4대 신뢰 문서:** 귀속 연도 법령 기준일과 모의계산 면책 문구, 로케일별 4대 정책 링크(`privacy.html`, `terms.html`, `about.html`, `contact.html` + `contact@paytaxhub.com`)를 빠짐없이 유지한다.
- **언어 격리 & Hreflang:**
  - 각 국가 실로(`/`, `/en-us/`, `/en-kr/`, `/ko-kr/`)는 내비게이션·크롤 메쉬·푸터를 해당 언어권 내부로 격리한다.
  - 독립 국가 도구이므로 `hreflang`은 자기 참조(`en`, `en-US`, `ko-KR`)를 원칙으로 하며, 루트(`/`)에만 `x-default`를 병기한다. 구형 `/en/korea-freelance-tax/` 링크를 절대 남기지 않는다.
  - `ko-KR`·`en` 본문에 한자(CJK) 오타나 마크다운 원시 볼드 기호(`**...**`)가 노출되지 않게 한다.

## 4. 금융·세무 도메인 문체 기준
- **명확하고 신뢰감 있는 전문 실무 문체**를 사용한다. SNS 블로그식 과장 어미(`~하더라고요`, `~잖아요?`)나 상투적 장식 이모지 남발을 지양한다.
- 문장 길이에 변화를 주되, 독자가 숫자와 법령 조건을 3초 안에 스캔할 수 있도록 표·단계별 요약·구체적 사례 숫자를 우선한다.
- 영어 엠대시(`—`) 대신 국문에서는 가운뎃점(`·`)이나 쉼표를 사용한다.
