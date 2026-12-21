# PayTaxHub 2027 애드센스 돌파·주 2회 자동화·백링크 운영 플레이북 (`OPS_PLAYBOOK_2027.md`)

> **작성일:** 2026-12-21 · **목표:** 2026-12-21 `가치가 별로 없는 콘텐츠` 거절 극복 → 4~6주 냉각기(2027년 1월 말~2월 초) 내 6대 정량 게이트 달성 후 **단 1회 정밀 재신청 승인**.  
> **원칙:** `main` 직접 push 금지(자동화는 `auto/*` PR 생성만 허용) · 6대 게이트 통과 전 AdSense `검토 요청` 클릭 금지 · 화이트햇 유입만 사용(트래픽 구매·품앗이·스팸 링크 절대 금지).

---

## PART 1. 대표님 콘솔 작업 체크리스트 (2026-12-21 진행 현황)

- [x] **GitHub 저장소 Public 전환 완료** (`https://github.com/bbu99054-a11y/paytaxhub`, HTTP 200 공개 검증 완료 → `about.html`·`methodology/`·`changelog/`·`contact.html`·`Person` Schema `sameAs`에 공식 연결 반영)
- [x] **Google AdSense 콘솔 정리 완료** (`postsyncapp.com` 삭제 + 유럽/미국 주 규정 CMP 연결 확인 완료. **단, G1~G6 `READY` 전까지 `검토 요청` 클릭 절대 금지**)
- [x] **GSC 미색인 유효 가이드 요청 완료** (`https://paytaxhub.com/ko-kr/guides/freelancer-hometax-may/`)
- [x] **GSC 구형 301 경로 7개 캐시 정리 완료** (`/health-insurance/`, `/33-tax/`, `/guides/*`)
- [x] **`noindex` 약관 5건 확인 완료** — `noindex, follow`가 적용된 URL은 GSC "색인 생성 요청"이 설계상 거부되는 것이 정상이며, 구글봇 자연 재크롤링 시 자동 탈색인됩니다(주 2회 진단에서 잔존 개수만 추적).
- [ ] **[Phase 1 배포 직후 1분 작업] 신규 3개 URL GSC 색인 생성 요청:**
  - `https://paytaxhub.com/ko-kr/guides/freelancer-22-percent-withholding-2027/`
  - `https://paytaxhub.com/changelog/`
  - `https://paytaxhub.com/ko-kr/changelog/`

---

## PART 2. 주 2회 정기 자동 진단(`auto/*` PR) 운영 규격

### 2-1. 애드센스 6대 통과 게이트 (매회 리포트 최상단 판정)
매주 화·금 자동 실행 시 Chrome(GSC · GA4 · 네이버) 데이터를 읽어 아래 6개 항목을 갱신하고 **`HOLD` / `READY`**를 판정합니다.

| 게이트 | 기준 항목 | 기준값 (2026-12-21) | 재신청 통과 조건 (`READY`) |
| :---: | :--- | :--- | :--- |
| **G1** | 냉각기 & 지속 큐레이션 | 도메인 40일 차 | 도메인 **80일+** & 최근 5주 매주 2회 발행 + `/changelog/` 최신화 |
| **G2** | GSC 색인 위생률 | 37개 중 12개 오염 (68%) | 구형 301·`noindex` 잔존 **3건 이하** (유효 색인율 **92%+**) |
| **G3** | 주력 실로 볼륨 & 시각자료 | KO 7편·EN 6편, SVG 3개 | KO 13편+ · EN 12편+ (합계 25편+), 신규 전편 SVG 또는 증거 캡처 포함 |
| **G4** | YMYL E-E-A-T & 위생 | **충족 완료** (실명·변경이력·문의폼·GitHub Public·AdSense 정리 완료) | 유지 및 주 2회 변경이력 누적 |
| **G5** | 실사용자 관심 (핵심) | GSC 38일 클릭 5회, 주간 구글 0 | 최근 28일 **구글+네이버 오가닉 클릭 150~300회+**, 일 활성 사용자 15명+ |
| **G6** | 기술·런타임 품질 | `npm test` PASS | `npm run build && npm test` PASS + 모바일(390px) 콘솔 에러 0건 |

### 2-2. 6주간 주 2회(화 KO / 금 EN) 12편 발행 백로그

| 주차 | 요일 | 실로 | 타겟 라우트 (슬러그) | 레이아웃 유형 | 필수 시각/증거 자료 |
| :---: | :---: | :---: | :--- | :--- | :--- |
| **W1** | 화(완료) | `ko-kr` | `/ko-kr/guides/freelancer-22-percent-withholding-2027/` | Type B+A (오해대조+영수증) | 2027 역산기 실측 캡처 |
| **W1** | 금 | `en-us` | `/en-us/guides/2027-irs-brackets-ssa-192300-cap/` | Type D (2026 vs 2027 충격) | 2027 OASDI/Bracket SVG + `irs.gov` Rev. Proc. 근거 |
| **W2** | 화 | `ko-kr` | `/ko-kr/guides/2027-long-term-care-1390-nhis/` | Type D (요율 인상 시뮬) | 2026 13.14% vs 2027 13.90% 건보 비교 SVG |
| **W2** | 금 | `en-us` | `/en-us/guides/form-w4-line-4c-paycheck-worksheet/` | Type C (서식 매핑 워크스루) | IRS Form W-4 Line 4(c) 공개 PDF 캡처 + 격주 분할표 |
| **W3** | 화 | `ko-kr` | `/ko-kr/guides/2027-monthly-rent-tax-credit-14m/` | Type A (케이스 영수증) | 1,000만→1,400만 확대 환급 비교 SVG |
| **W3** | 금 | `en-us` | `/en-us/guides/1099-high-income-consultant-deductions/` | Type A (고소득 케이스 해부) | $192.3K 초과 구간 SE Tax·Solo 401(k) 비교 SVG |
| **W4** | 화 | `ko-kr` | `/ko-kr/guides/year-end-dec-work-jan-pay-22-tax/` | Type B (오해 vs 법령) | 지급일 기준·지급명세서 홈택스 확인 체크리스트 SVG |
| **W4** | 금 | `en-us` | `/en-us/guides/ca-ny-tx-1099-take-home-2027/` | Type D (주별 순수령 비교) | CA/NY/IL/TX 2027 실수령 막대 SVG + 시뮬레이터 캡처 |
| **W5** | 화 | `ko-kr` | `/ko-kr/guides/severance-irp-30-percent-tax-cut/` | Type A (일시금 vs 연금) | 퇴직소득세 30% 감면 연금수령 비교표 + SVG |
| **W5** | 금 | `en-us` | `/en-us/guides/quarterly-1040es-penalty-form-2210/` | Type C (서식 매핑 워크스루) | IRS Form 1040-ES / 2210 공개 서식 캡처 + 기한표 |
| **W6** | 화 | `ko-kr` | `/ko-kr/guides/freelancer-bookkeeping-threshold-2027/` | Type B (단순·기준·간편장부) | 업종코드별 경비율 절벽 구간 SVG + 시뮬레이터 캡처 |
| **W6** | 금 | `en-us` | `/en-us/guides/s-corp-vs-sole-prop-1099-breakeven/` | Type D (손익분기 시뮬) | 순이익 구간별 S-Corp vs Sole Prop SE 절감 SVG |

### 2-3. 주 2회 스케줄 자동화 실행 프롬프트 (그대로 복사해 등록)

```text
PayTaxHub 주 2회 정기 애드센스·SEO 자동화 루틴을 수행하라. (.agent/OPS_PLAYBOOK_2027.md 및 .agents/skills/ymyl-seo-copy/SKILL.md 필독)

1. [실시간 텔레메트리 진단]
   - Chrome(GSC·GA4·네이버 서치어드바이저)에서 최근 28일 클릭·노출·색인 오염 수·유입 채널을 읽고,
     OPS_PLAYBOOK_2027.md의 6대 애드센스 통과 게이트(G1~G6) 현황표와 HOLD/READY 판정을 작성하라.
   - 단, G1~G6가 모두 READY가 되기 전까지 애드센스 검토 요청을 절대 권고·실행하지 마라.

2. [auto/* 작업 브랜치에서 콘텐츠 1편 + 유지관리 PR 생성]
   - `main`에서 최신 브랜치를 따서 `auto/2027-growth-YYYYMMDD` 브랜치를 생성하라(main 직접 push 절대 금지).
   - OPS_PLAYBOOK_2027.md 2-2 백로그에서 다음 미발행 가이드 1편(화=ko-kr, 금=en-us 교대)을 작성하라.
   - [필수 품질 기준]:
     * 탈(脫)AI 문체 준수(`~인 셈이죠`, `~원리죠`, `In today's fast-paced world`, `delve into` 등 상투어 금지).
     * 직전 글과 다른 비정형 레이아웃(Type A/B/C/D 중 지정 유형) 사용.
     * 인라인 SVG 도표 1개 이상 또는 저작권 안전한 증거 캡처(`mvp/assets/guides/`, 자체 시뮬레이터·law.go.kr·irs.gov·ssa.gov 공개 문서만 허용, width/height/lazy/figcaption 필수) 삽입.
     * 계산기 엔진으로 모든 숫자를 직접 검산해 본문에 반영하고, 작성자 Schema는 유영무/Youngmu Yu (`Person`) 사용.
   - `/changelog/` 및 `/ko-kr/changelog/`에 오늘 날짜 작업 로그를 1항목 추가하라.
   - GSC에서 노출이 3회 이상 잡혔으나 클릭이 0인 기존 페이지 1건의 `<title>`/`<meta description>`을 CTR 보정하라.

3. [검증 및 PR 생성]
   - `npm run build && npm test` 3단계 게이트(PROBE/AUDIT/SIMILARITY) 100% 통과를 확인하라.
   - `npm run serve`로 띄워 신규 페이지의 데스크톱(1280px)·모바일(390px) 콘솔 에러 0건·이미지 로드·레이아웃을 검증하라.
   - `auto/*` 브랜치만 push하고 GitHub PR을 생성하라. PR 본문에 아래 3가지를 반드시 포함하라:
     (a) 애드센스 6대 게이트(G1~G6) 최신 스코어보드 및 HOLD/READY 판정
     (b) 변경 파일 요약 및 검증 수치
     (c) 대표님이 5분 내 복붙해 배포할 외부 백링크 초안 2종(네이버 블로그용 요약+UTM 링크, 커뮤니티/Reddit 답변형 초안+UTM 링크).
```

---

## PART 3. 대표님이 직접 실행할 백링크·실사용자 유입 풀 트랙 매뉴얼

> **핵심 원칙 (Google Spam Policy 준수):** 링크 구매, 댓글 도배, 의미 없는 커뮤니티 홍보글은 도메인 신뢰도를 파괴합니다. 모든 외부 글은 **"본문 자체만 읽어도 90% 문제가 해결되는 정보성 글 + 하단 참고용 무료 로컬 계산기 1줄"** 구조를 유지합니다.

### 3-1. UTM 추적 표준 (GA4 채널 성과 측정용)
- 네이버 블로그: `?utm_source=naver_blog&utm_medium=referral&utm_campaign=kr_2027_22tax`
- 한국 커뮤니티: `?utm_source=blind&utm_medium=community&utm_campaign=kr_2027_22tax` (또는 `clien`, `disquiet`, `geeknews`)
- 미국 Reddit: `?utm_source=reddit&utm_medium=community&utm_campaign=us_2027_1099`
- 프로덕트 런칭: `?utm_source=producthunt&utm_medium=launch&utm_campaign=v31_2027` / `hackernews`
*(참고: PayTaxHub의 `ga-init.js`는 `utm_*`만 보존하고 금융 입력 파라미터는 자동 마스킹합니다.)*

### 3-2. 한국 채널 (주 2회 · 회당 10~15분)
1. **네이버 블로그 (최우선 — 이미 GA4에서 `naver_blog / referral` 유입 검증됨):**
   - **주기:** 화요일(한국 PR 머지 직후) + 목/금요일 주 2회.
   - **작성 방식:** PayTaxHub 본문을 그대로 복사하지 말고(**중복 콘텐츠 방지**), 핵심 수치표 1개 + 3~4문단 실전 요약 + 자체 계산기 캡처 1장을 올린 뒤 글 하단에 `"본인 연봉·매출 기준 10초 검산(회원가입·로그인 없음): https://paytaxhub.com/ko-kr/33-tax/?utm_source=naver_blog&utm_medium=referral&utm_campaign=kr_2027_22tax"` 형태로 자연 연결.
   - **1주차 추천 제목:** `2027년 프리랜서 3.3% → 2.2% 변경, 월급은 느는데 5월에 돈 토해내는 구간 정리`
2. **직장인·개발자 커뮤니티 (주 1회 선별 공유, 도배 금지):**
   - **디스콰이엇(Disquiet) · 긱뉴스(GeekNews):** *"서버 전송 0바이트·로그인 없는 2027년 2.2% 프리랜서·N잡 세금 계산기 오픈(18개 법령 회귀 테스트 내장)"* 메이커 스토리로 1회 정식 등록 → 고신뢰 자연 백링크 확보.
   - **블라인드 · 클리앙 · 프리랜서 오픈채팅:** "2027년 2.2% 바뀌면 5월에 세금 더 내나요?", "부업 매출 2,000만 넘으면 회사에 걸리나요?" 같은 **실제 질문 글에 정확한 법령·숫자 답변을 단 뒤** 참고 검산 링크 1줄 첨부.

### 3-3. 미국·글로벌 채널 (주 1~2회 + 2027 1회 런칭)
1. **Reddit 질문 답변형 (r/freelance, r/sidehustle, r/tax, r/overemployed, r/korea):**
   - **절대 금지:** 새 스레드로 "Check out my calculator!" 홍보글 올리기(즉시 삭제·밴).
   - **정석 실행:** W-2 + 1099 OASDI 상한(`$192,300`), Form W-4 Line 4(c), 한국 E-2/F-visa 2.2%/3.3% 환급을 묻는 질문에 **직접 숫자 계산 답변을 먼저 써주고**, 맨 아래 `"If you want to tweak your own W-2/1099 numbers without signing up, I built a browser-only 2026–2027 estimator here: ..."` 한 줄만 자연스럽게 첨부.
2. **Show HN (Hacker News) & Product Hunt (Phase 1 배포 + GitHub Public 전환 직후 1회 런칭):**
   - **포지셔닝:** `"Show HN: PayTaxHub – Zero-server, browser-local 2026–2027 tax simulator for US W-2+1099 and Korea 2.2% freelancers"`
   - **강점 포인트:** No login, 0 bytes uploaded to server, pure deterministic JS modules with 18 statutory boundary tests, instant CSV/Markdown export.
   - 1회 런칭만으로도 개발자·프리랜서 커뮤니티의 초기 자연 백링크(DR 상승)와 미국 오가닉 브랜드 검색(`paytaxhub`)을 동시에 점화할 수 있습니다.
