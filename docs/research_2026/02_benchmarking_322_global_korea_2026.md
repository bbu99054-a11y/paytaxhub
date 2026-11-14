# 02. 2026년 급여·세무 웹툴 3·2·2 벤치마킹 분석 (해외 7곳 + 국내 7곳)

작성 기준: 2026년 11월 (실브라우저 라이브 DOM·구조 점검 + 검색 검증 기반)

---

## Part A. 해외 3·2·2 벤치마킹 (7개 사이트)

### A-1. 대상 선정
- **대형 금융 권위자 3곳**: SmartAsset, ADP Paycheck Calculator, NerdWallet
- **pSEO·계산기 전문 허브 2곳**: Omni Calculator, Talent.com
- **최근 1~2년 성장 신생 인디 급여·세무 마이크로 웹툴 2곳**: TaxStackHub (`taxstackhub.ai`), WorkRate (`workrate.me`) *(참고 대조군: HRTailor.AI)*

### A-2. 해외 7개 사이트 핵심 비교 매트릭스

| 구분 | 사이트 | ① URL 패턴 & 스키마 | ② 첫 화면 입력(`top`) & 광고 iframe | ③ 하단 목차 분량 | ④ YMYL 연도·면책 | ⑤ 핵심 빈틈 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 대형1 | **SmartAsset** | `/taxes/paycheck-calculator`<br>`/[state]-paycheck-calculator`<br>(`WebPage`, hreflang 없음) | 입력 7개 `top: 739~1126px`<br>광고·트래커 iframe 5개 | 약 2,697단어<br>브라켓·FICA·주별 링크 | `2025/2026` 구분<br>SEC 자문사 분리 면책 | 구형 W-4 allowances 잔존, 폼 하단 밀림 |
| 대형2 | **ADP** | `/resources/tools/calculators/salary-paycheck-calculator`<br>(`HowTo`, `en-us`/`x-default`) | `<PWC-PCC-MFE>` Shadow DOM 아코디언 4단계 | 약 1,635단어<br>원천징수 가이드·FAQ | `2026` 명시<br>상단 일반 추정 고지 | Shadow DOM 격리, 모바일 스텝 이동 불편 |
| 대형3 | **NerdWallet** | `/taxes/calculators/tax-calculator`<br>(`BreadcrumbList`, `Organization`) | `top: 476~953px` 7개 입력<br>동의·트래킹 iframe 3개 | 약 2,193단어<br>2026 브라켓·환급·FAQ | `2026`/`2025` 토글<br>제휴 보상·CPA 고지 | 연방세 중심(W-2+1099 부업 합산 약함) |
| 허브1 | **Omni Calculator** | `/finance/gross-to-net`<br>(`Article`×2, `FAQPage`×2) | `top: 522~897px` 11개 입력<br>**광고·추적 iframe 32개** | 약 1,266단어<br>개념·수식·FICA·FAQ | `2026` 표기<br>별도 면책 문구 약함 | 과다 iframe으로 로딩 타임아웃, 단일 세율 수동 입력 |
| 허브2 | **Talent.com** | `/tax-calculator`, `/es/tax-calculator`, `/tax-calculator/New+York` (`FAQPage`) | `top: 321px` 입력창<br>AdSense iframe 4개 | 약 1,034단어<br>Taxberg·구인·주별표 | `2026` 명시<br>**면책조항·법령출처 누락** | YMYL 면책 부재, 공백 `+` URL, 구인카드 혼잡 |
| 인디1 | **TaxStackHub** | `/tools/se-tax-calculator`<br>`/guides/self-employment-tax`<br>(`SoftwareApplication`+`FAQPage`+`HowTo`) | AI 질문창 `top: 317px` + 폼 전환 `385px`<br>**광고 iframe 0개** | 약 1,176단어<br>2026 SE세·관련 툴·주별 | `April 2026 · IRS Rev. Proc. 2025-61` 명시 + 경고 배너 | AI 프롬프트 우선 UX로 즉각 폼 조정 1클릭 지연 |
| 인디2 | **WorkRate** | `/` 루트 단일 툴 (호주 시급·교대근무 특화, 스키마 없음) | `Manual`/`Award` 모드 `top: 544px`, CSV 내보내기, iframe 3개 | 약 710단어<br>시급표·사용법·팁 | `2026` 표기<br>추정치 문구만 존재 | 정식 세무 면책·법령 원문 링크·구조화 데이터 부족 |

### A-3. 해외 5대 관점 심층 추출

1. **① URL·서브디렉토리 구조**:
   - 대형사는 `/taxes/...` 또는 `/resources/tools/calculators/...`처럼 신뢰 콘텐츠 폴더 아래 도구를 둔다.
   - Talent.com은 `/tax-calculator/[State]` pSEO 매트릭스를 운영하나 `/New+York`처럼 `+` 공백 인코딩이 섞인 레거시 주소가 남아 있다. 반면 TaxStackHub는 계산기(`/tools/...`)와 해설 칼럼(`/guides/...`)을 디렉토리 차원에서 분리하고 `SoftwareApplication`·`BreadcrumbList`를 완비했다.
2. **② 첫 화면 입력 UX**:
   - SmartAsset(`top: 739px~`)과 Omni(`top: 489px` H1)는 상단 광고와 배너 때문에 첫 화면에서 계산기가 잘린다. NerdWallet은 상단에 큰 예상 결과 숫자(`$13,169.88`)를 먼저 띄워 시선을 붙잡고, WorkRate는 `CSV Export`와 실무 시프트 입력을 바로 제공한다.
   - 참고 대조군인 `hrtailor.ai/salary-calculator`는 겉보기에는 계산기 페이지지만 첫 화면에 자동 재생 프리뷰만 두고 실제 실행은 별도 앱/로그인 크레딧 퍼널로 넘기는 AI SaaS 래퍼 구조였다. 비로그인 즉시 연산 도구가 검색 사용자 만족도에서 유리하다.
3. **③ 계산기 하단 콘텐츠 목차**:
   - 상위 노출 대형사(SmartAsset 2,697단어, NerdWallet 2,193단어)는 단순 사용법이 아니라 **당해/차기 연도 세율 브라켓 비교표, 공제(Deduction) 작동 원리, 4개 이상의 심층 FAQ, 주별 교차 링크**를 모두 본문에 통합해 둔다.
4. **④ YMYL 신뢰 장치**:
   - 가장 우수한 패턴은 TaxStackHub의 `"Tax data verified: April 2026 · IRS Rev. Proc. 2025-61 · SSA.gov · IRC § 1401"` 표기와 NerdWallet의 `제휴 보상 공시 + CPA 자문 권고` 분리 모델이다. Talent.com은 2026년 연도만 박고 면책 블록이 빠져 YMYL 취약점을 드러냈다.
5. **⑤ 해외 대형사의 빈틈**:
   - **W-4 구형 용어 방치**(SmartAsset의 `withholding allowances` 필드·설명 잔존), **광고·추적 과적재**(Omni 32개 iframe으로 인한 타임아웃), **W-2 본업 + 1099 부업 합산 및 자영업세·분기 예납 통합 시뮬레이션 부재**, **Shadow DOM/리드 수집 배너 피로감**이 핵심 공략 지점이다.

---

## Part B. 국내 3·2·2 벤치마킹 (7개 사이트)

### B-1. 대상 선정
- **대형 권위자 3곳**: 사람인 (`saramin.co.kr`), 인크루트 (`lab.incruit.com`), 네이버 임금계산기 (`search.naver.com` SERP 위젯) *(※ 잡코리아 `/service/user/Tool/PayCheck`는 SPA 빈 껍데기/텍스트 230자 오류로 대조 관찰)*
- **pSEO·계산기 전문 허브 2곳**: 계산기24 (`calc24.kr`), 근로 계산기 (`work.calculate.co.kr`)
- **최근 1~2년 성장 신생 인디 급여·세무 웹툴 2곳**: 연봉툴즈 (`yeonbongtools.com`), 플랜씨 Plan-C (`plan-c.lifecarelog.co.kr`)

### B-2. 국내 7개 사이트 핵심 비교 매트릭스

| 구분 | 사이트 | ① URL 패턴 & 스키마 | ② 첫 화면 입력(`top`) & 광고 iframe | ③ 하단 목차 분량 | ④ YMYL 연도·면책 | ⑤ 핵심 빈틈 |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| 대형1 | **사람인** | `/zf_user/tools/salary-calculator` (모바일 `/helper-tool/...` 분리)<br>Canonical 끝 `?` 잔존, 스키마 `Thing` | 입력 8개 `top: 664~1117px`<br>광고·Criteo 등 iframe 4개 | 약 2,266자<br>(입력·결과 외 에디토리얼 목차 부재) | `2026년` 명시<br>법적 효력 없음·간이세액표 고지 | 입력 폼 과다 세로 길이, N잡/3.3%/건보료 미지원 |
| 대형2 | **인크루트** | `incruit.com/tools/salary/` -> `lab.incruit.com/editor/salary/` 리디렉션<br>(`WebApplication`, `FAQPage`×2) | 입력 5개 `top: 243~405px`<br>**광고 iframe 0개** | 약 1,584자<br>구간별 비교표·FAQ·공채정보 | `2026년` 명시<br>참고용·법적 효력 없음(`~어요`체) | 서브도메인 리디렉션, 부업·건보료 임계점 부재 |
| 대형3 | **네이버 위젯** | 독립 URL 없음 (`search.naver.com` SERP 최상단 임베디드 위젯) | 시급/연봉/퇴직금 탭 + [계산하기] 클릭형(비실시간) | 하단 가이드 없음<br>(209시간 안내 + 외부 링크 2개) | **2026.11 기준 여전히 `2024년 3월` 간이세액표 표기** | 구형 2024년 기준 방치, URL 공유/복합 세무 불가 |
| 허브1 | **계산기24** | `/종합소득세-계산기/` (국문 슬러그 + trailing slash)<br>(`WebApplication`, `FAQPage`) | 입력 4개 `top: 285~456px`<br>AdSense iframe 7개 | 약 3,615자<br>산식·FAQ·사례·실수5가지·검증법 | `2026` 명시<br>소득세법 출처 + 3줄 정밀 면책 | 본문 중간 광고 슬롯 다수(7개)로 가독성 단절 |
| 허브2 | **근로 계산기** | `work.calculate.co.kr/annual-salary-calculator`<br>(스키마 **0개**) | 입력 6개 `top: 514~695px`<br>**AdSense iframe 15개** | 약 520자<br>(공지사항·관련 계산기만 존재) | `2026` 연도만 표기<br>**면책조항·법령 근거 누락** | 극단적 Thin Content(520자) + 과다 광고 15개 |
| 인디1 | **연봉툴즈** | `/salary/calculator?sal=50000000`<br>`/salary/table/0/200000/1` (`/2027`)<br>(`WebSite`, `FAQPage`) | 입력창 `top: 174px` + 프리셋 칩 `230~278px`<br>**광고 iframe 0개** | 약 1,175자<br>실수령표·법령링크·FAQ·연봉 딥링크 | `요율 기준일 2026-11-05` + `law.go.kr` 직접 링크 | 단일 근로소득 중심(N잡 합산·건보료 판독 부재) |
| 인디2 | **플랜씨 (Plan-C)** | `/calculators/income`, `/planner`<br>(`WebApplication`, `WebSite`, `FAQPage`) | 프리셋(`639px`) + `±10만/100만/1천만` 버튼(`679px`) + 저장/공유, iframe 0개 | 약 1,153~2,964자<br>항목별 내역 + 허브 재정루프·FAQ | `2026년 최신 요율` + 참고용 추정치 고지 | 초기 쿠키 모달 간섭, 프리랜서·종소세 합산 특화 부족 |

### B-3. 국내 5대 관점 심층 추출

1. **① URL·서브디렉토리 구조**:
   - 사람인(`/zf_user/...` vs `m.saramin...`)과 잡코리아(`/service/user/Tool/PayCheck` 빈 SPA)는 레거시 URL·모바일 분리 부채가 크다. 인크루트는 `incruit.com/tools/salary/`가 `lab.incruit.com`으로 리디렉션된다.
   - 반면 계산기24(`/종합소득세-계산기/`)와 플랜씨(`/calculators/income`)는 깔끔한 단일 반응형 경로와 `WebApplication` 스키마를 사용한다. 연봉툴즈는 `/salary/calculator?sal=...` 쿼리 파라미터 딥링크를 적극 활용해 연봉 구간별 진입을 유도한다.
2. **② 첫 화면 입력 UX**:
   - **근로 계산기**는 상단 공지와 AdSense 15개 때문에 입력창이 `top: 514~695px`로 추락한 반면, **연봉툴즈**(`top: 174px`)와 **플랜씨**(`±10만/100만` 증감 칩 + `저장/공유`)는 광고 없이 첫 화면에서 즉시 조작이 끝난다.
   - 사람인 역시 8개 필드가 세로 `664~1117px`에 걸쳐 있어 모바일에서 입력과 결과 표를 동시에 보기 어렵다.
3. **③ 계산기 하단 콘텐츠 목차**:
   - 네이버 위젯과 근로 계산기(520자), 사람인(해설 목차 없음)은 정보 깊이가 얕다.
   - 벤치마킹 모범은 **계산기24(3,615자)**다: `산식 -> FAQ -> 개요 -> 산정 흐름 -> 사례별 시뮬레이션 -> 절세 방법 -> 자주 하는 실수 5가지 -> 관련 법령 및 기관 -> 신고 전 검증 방법` 순으로 검색 의도와 체류시간을 모두 잡았다.
4. **④ YMYL 신뢰 장치**:
   - 네이버 임금계산기가 **2026년 11월에도 `2024년 3월` 간이세액표 문구를 그대로 노출**하고 있는 점은 대형 포털의 치명적 사각지대다.
   - 반대로 연봉툴즈의 `"요율 기준일 2026-11-05"` + `law.go.kr` 법령 조문 직접 링크 패턴은 1인 개발 툴이 대형사보다 높은 신뢰를 얻는 가장 효과적인 장치다.
5. **⑤ 국내 대형사의 빈틈**:
   - **N잡·부업 합산 종합소득세 누진세율 점프 미지원**: 대형 3사와 인디 2곳 모두 "근로소득 단독 4대 보험"만 뗀다. 본업 연봉과 3.3% 사업소득을 합산했을 때 5월 추납/환급이 어떻게 갈리는지 보여주는 툴이 없다.
   - **건보료 보수외 소득 2,000만 원 임계점 및 회사 통보 공포 미해소**: 직장인이 부업을 할 때 가장 두려워하는 "총매출이 아니라 경비 차감 후 순소득 2,000만 원 기준", "초과분만 월할 부과", "개인 주소지 별도 고지(회사 통보 안 됨)" 여부를 판독해 주는 계산기가 대형사에 없다.
   - **퇴직금 통상임금 vs 평균임금 역전 특례(근로기준법 제2조 제2항) 및 리포트 복사 루프 누락**: 평균임금만 계산하거나, 계산 결과를 마크다운/CSV(UTF-8 BOM)로 뽑아가는 실무 편의성이 부족하다.

---

## Part C. 거시적 종합 인사이트 (해외·국내 14개 사이트 교차 결론)

1. **대형사의 방어벽은 브랜드뿐, 실제 도구 품질은 인디에게 역전당하고 있다**: 해외의 SmartAsset(구형 W-4 잔존)·Omni(32개 iframe 타임아웃)·Talent(면책 부재), 국내의 네이버(2024년 기준 지연)·사람인(세로 1,100px+ 폼·Trailing `?` canonical)·근로계산기(15개 광고·520자) 모두 기술·UX·최신성 결함을 노출하고 있다.
2. **차세대 필승 조합**: **연봉툴즈/플랜씨의 0ms 프리셋·증감 UX 및 기준일·`law.go.kr` 출처 투명성** + **계산기24/SmartAsset의 심층 목차(산식·세율표·사례 시뮬레이션·실수 5가지·FAQ)** + **TaxStackHub의 복합 세무 웨지(본업+부업 합산, 임계점 판정, 경비율 역산)** 를 하나로 통합하는 것이 2026년 가장 강력한 시장 진입 공식이다.
