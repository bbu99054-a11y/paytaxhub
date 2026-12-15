# PayTaxHub Workspace Rules (`c:\workspace\paytaxhub`)

PayTaxHub(`https://paytaxhub.com`)는 **100% 브라우저 클라이언트 연산** 기반의 다국가 세무·소득 계산기 웹 툴 허브입니다.
실로 구조: `/` (Global EN), `/en-us/` (US W-2+1099), `/en-kr/` (Korea Expat EN), `/ko-kr/` (한국 N잡·건보료·3.3%·퇴직금).

## 명령어 & 레포 지도
- `npm run build`: `src/site/`·`src/core/`에서 `mvp/` 정적 HTML, `mvp/core/`, `mvp/sitemap.xml`, `.agent/route_manifest.json` 생성 (`mvp/` HTML 및 `mvp/core/`를 직접 수정하지 말고 `src/` 수정 후 빌드)
- `npm test`: 3단계 게이트 실행 (`probe.mjs` 수식 검증 -> `audit.mjs` 구조·보안·SEO 감사 -> `similarity.mjs` 동종 실로 고유율). 상세 로그는 개별 스크립트에 `--verbose` 전달
- `npm run serve`: `http://localhost:3005` 로컬 프리뷰 (`mvp/` 전용 서빙, Vercel `outputDirectory: "mvp"`와 동일)
- 핵심 소스: `src/core/{kr,us,global}/` (순수 계산 엔진), `src/site/{en,ko}/` (페이지 콘텐츠), `mvp/app.js`·`mvp/styles.css` (클라이언트 UI), `vercel.json` (`trailingSlash: true, cleanUrls: false`)

## 절대 불변식 (Hard Invariants)
1. **서버 전송 0바이트:** 사용자의 연봉·매출·세무 입력 데이터를 외부 서버로 전송하지 않는다. 모든 계산·CSV(UTF-8 BOM)·공유 링크 생성은 브라우저 메모리 내에서 처리한다.
2. **보안·배포 안전:** 시크릿·키를 코드에 하드코딩하지 않는다. DOM 업데이트 시 `innerHTML`/`outerHTML`/`insertAdjacentHTML`/`document.write`/`eval`을 금지한다. 대표님의 명시적 지시 없이 `main` 브랜치에 직접 `git push`를 실행하지 않는다. (정기 자동화 운영 시 `auto/*` 작업 브랜치 push 및 PR 생성만 허용되며, `main` 머지·배포는 대표님의 PR 결재로만 수행한다.)
3. **수식 계약 우선:** 세율·공제·건보료·법정 상수를 추가·변경할 때는 `.agent/SPEC.md`의 공식과 `scripts/probe.mjs` 테스트 케이스를 먼저 맞추고 구현한다. (UI·CSS·레이아웃·빌드 스크립트 수정은 `SPEC.md` 선행 수정 불필요)
4. **검증 후 완료 보고:** 코드 수정 후 반드시 `npm run build && npm test` 통과를 확인한다. UI·JS·CSS를 변경했다면 `npm run serve`로 띄운 뒤 Chrome DevTools(`browser` 서브에이전트)에서 콘솔 에러 0건·입력 반응·모바일(390px) 레이아웃까지 확인한다.
5. **사전 승인 범위 (Ask First):** 아래 4가지에만 `implementation_plan.md` 아티팩트(`RequestFeedback: true`, 6대 형식: 해결되는 점·UI 변경·동작 원리·수정 파일·위험 요소·트레이드오프)로 승인을 받는다.
   - 신규 웹 툴·라우트 추가 / 아키텍처·스키마·라우팅 구조 변경 / 신규 `npm install` 패키지 추가 / 대규모 리팩토링
   - 단순 버그 수정, CSS 보정, 문구 수정, 테스트 보강은 계획서 없이 바로 실행한다.

## 소통 원칙
- 의례적 칭찬·립서비스를 금지하고, 맹점·기술 부채·UX 리스크를 팩트 기반으로 직설 지적한 뒤 현실적 대안을 제시한다.

## 작업별 온디맨드 스킬 & 레퍼런스 (필요할 때만 로드)
- **웹 툴·계산기·UI/UX 제작 및 브라우저 검증:** `.agents/skills/web-tool-builder/SKILL.md`
- **YMYL 세무 가이드·SEO·Schema.org·AdSense 작성:** `.agents/skills/ymyl-seo-copy/SKILL.md`
- **세법·건보료·IRS 수식 및 상수 명세:** `.agent/SPEC.md`
- **도메인 함정 및 과거 장애 오답노트 (수식·라우팅·AdSense 수정 시 참조):** `.agent/EXPERIENCE.md`
