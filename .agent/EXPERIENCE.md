# PayTaxHub Domain Gotchas & Post-Mortem Memory

> **언제 읽는가:** 세법·건보료 수식, Vercel/DNS 라우팅, 다국어 ISO 실로, AdSense·SEO 인프라를 수정할 때만 참조한다. 이미 `probe.mjs`·`audit.mjs`가 자동 차단하는 일반 사항은 생략하고, 실수 재발 위험이 높은 핵심 함정만 유지한다.

## 1. 세무 · 노무 · 건보료 계산 함정
| 영역 | 흔한 실수 (금지) | 올바른 규칙 (법령 근거) |
| :--- | :--- | :--- |
| **건보료 2,000만 임계점 기준** | 부업 총매출(Gross)을 2,000만 원과 비교 | 반드시 필요경비 차감 후 순소득(`netSideIncome`)으로 비교 (국민건강보험법 시행령 제41조, 소득세법 제19조). |
| **보수외 소득월액 & 회사 통보** | 전체 순소득에 부과하거나 회사 인사팀 통보로 안내 | 2,000만 원 **초과분만** `/12 × 7.19%`(+장기요양 `13.14%`, 2026 확정 요율), 10원 미만 절사. 개인 주소지 별도 고지이므로 회사 미통보(타사 4대보험 이중입사·직원 고용 예외). |
| **국세·공과금 단수 처리** | `Math.round()` 사용으로 1~9원 오차 발생 | 국고금관리법 제47조에 따라 `Math.floor(amount / 10) * 10` (10원 미만 절사) 고정. |
| **합산 누진세율 구간 점프** | 본업·부업을 각각 세율 적용 후 합산 | 합산 과세표준 산출세액에서 본업 단독 산출세액을 뺀 순증액(`ΔT`)으로 부업 귀속 세액을 구한 뒤 기납부 3.3%와 차감(음수=5월 환급). |
| **퇴직금 통상임금 역전 특례** | 퇴직 전 3개월 평균임금만 일괄 적용 | 1일 평균임금 < 1일 통상임금(`월통상임금/209×8`)이면 통상임금을 자동 채택 (근로기준법 제2조 제2항). |
| **미국 W-2 + 1099 OASDI 상한** | 1099 NESE 전체에 12.4% OASDI 중복 과세 | 2026 SSA 임금 상한 `$184,500`에서 `w2Gross`를 먼저 차감한 잔여 한도에만 12.4% 적용. |

## 2. 웹 툴 UX · 파일 출력 · 보안 함정
- **엑셀 CSV 한글 깨짐:** Windows Excel은 UTF-8 BOM(`\uFEFF` / `[0xEF, 0xBB, 0xBF]`)이 없으면 CP949로 깨뜨린다. 모든 CSV 생성기는 선두 BOM을 강제한다.
- **iOS 소수점 숫자 키패드:** `step="0.1"`/`"0.5"` 등 소수 입력 `<input type="number">`에 `inputmode="numeric"`을 쓰면 iOS Safari에서 소수점(`.`) 키가 사라진다. 정수만 `numeric`, 소수는 반드시 `inputmode="decimal"`을 사용한다.
- **SSR 초기 KPI 정합성:** 정적 HTML에 박아둔 초기 KPI 숫자와 `taxEngine` 기본 입력 산출값이 어긋나면 초기 로드 시 숫자가 튀는(FOUC) 현상이 생긴다. `src/site/` 초기값은 엔진 기본 출력과 일치시킨다(`PROBE-16`).
- **Grid 고아 셀(Orphan Cell):** 4개 카드에서 상단 Verdict를 전체 폭(`1 / -1`)으로 쓰려면 2열이 아닌 6컬럼(`repeat(6, 1fr)`) 그리드로 짜서 하단 3개 카드를 `span 2`로 정렬한다.

## 3. 배포 · SEO · 다국어 실로 함정
- **Vercel + Cloudflare DNS:** Cloudflare 프록시(주황 구름)를 켜면 Vercel Let's Encrypt SSL 발급이 막힌다. `DNS only`(회색 구름) + 프로젝트 전용 Vercel CNAME을 유지한다.
- **Vercel Trailing Slash 308 리디렉션 색인 거부:** `vercel.json`은 `"cleanUrls": false, "trailingSlash": true`를 유지해야 디렉토리 라우트(`/ko-kr/.../`)와 정책 파일(`/privacy.html`) 모두 리디렉션 없이 `200 OK`로 서빙된다.
- **글로벌 루트(`/`) 공백 금지:** 애드센스 봇(`Mediapartners-Google`)은 루트에 빈 리다이렉트·언어 선택기만 있으면 심사 거절한다. 루트(`/`)는 완결된 영문 도구 허브로 유지한다.
- **ISO 실로 언어 격리 & Hreflang:** `/`, `/en-us/`, `/en-kr/`, `/ko-kr/`는 각 언어권 내비게이션·푸터·마크다운·CSV를 완전히 격리한다(영문 로케일에 한글 0%). 독립 국가 도구이므로 `hreflang`은 자기 참조(`en`, `en-US`, `ko-KR`, 루트만 `x-default`)를 사용하고 구형 `/en/korea-freelance-tax/`는 301 리다이렉트 외 링크 노출을 금지한다.
- **AdSense CSP 화이트리스트:** `vercel.json` CSP의 `script-src`, `connect-src`, `frame-src`에 `googlesyndication.com`, `doubleclick.net`, `fundingchoicesmessages.google.com`, `adtrafficquality.google`이 빠지면 광고·동의 배너가 차단된다.
