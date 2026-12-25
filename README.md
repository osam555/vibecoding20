# 대충 코딩 스쿨 대충영어 오쌤

코딩을 몰라도 Claude Code와 함께 홈페이지(10강)와 웹 서비스(20강)를 만드는 무료 강의 사이트.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 배포 전 확인
npm run test:hero # 빌드 뒤 실행: 홈 첫 화면 장면이 다른 페이지에 다녀와도 남는지 확인
npm run test:content # 빌드 뒤 실행: 깨진 글자(�)와 화면에 그대로 보이는 ** 기호가 없는지 확인
```

## 구조

- `src/lib/courses.ts` — 과정 목록 (slug, 제목, 부 구성)
- `src/content/courses/<과정>/lesson-NN.md` — 강의 본문 (frontmatter: number, title, subtitle, goal, minutes, part)
  - 본문에서 `::: practice` … `:::` 블록(안에 `- [ ]` 체크리스트)을 쓰면 '🧪 실습' 카드로 렌더링됩니다
  - 과정 폴더의 `summary.md`(frontmatter: title, updated)가 있으면 과정 페이지 강의 목록 위에 '과정 요약'으로 표시됩니다 (강의 목록에서는 제외)
  - 본문에서 `::: windows` … `:::` / `::: mac` … `:::` 블록을 쓰면 강의 상단에 Windows/macOS 전환 버튼이 생깁니다
- `src/content/{skills,tips,ideas}/*.md`, `src/content/{prompts,repos}.ts` — 부가 섹션
- `src/lib/lessons.ts` — 마크다운 로더
- `src/app/page.tsx` — 홈 (커리큘럼 + FAQ)
- `src/app/scene.css`, `src/components/scene/` — 홈·메뉴·목록·상세가 함께 쓰는 입체 스타일(깊이·기울기·창틀·움직임)과 부품. CSS 3D 만 쓰고 캔버스는 쓰지 않습니다
- `src/app/lectures/[course]/` — 과정 페이지와 개별 강의 페이지

강의를 추가·수정하려면 `src/content/courses/<과정>/`의 마크다운만 편집하면 됩니다. 새 과정은 `courses.ts`에 등록하고 폴더를 만들면 됩니다.

## 배포

GitHub에 push 후 Vercel에서 저장소를 import하면 됩니다.

필요 없는 빌드는 건너뜁니다. `vercel.json`의 `ignoreCommand`가 `scripts/vercel-ignore-build.mjs`를 실행합니다(시험: `npm run test:vercel-ignore`).

- 운영(`main`): 마지막 성공 배포 뒤로 사이트 파일이 바뀌었으면 언제나 빌드합니다. `scripts/`, 루트의 `.md`, `eslint.config.mjs`, 도구 폴더(`.omc` 등)만 바뀌면 건너뜁니다.
- 미리보기: 보이는 화면(페이지·강의 본문·컴포넌트·`src/lib`·스타일·`public`)이 바뀐 브랜치만 빌드합니다. API, `robots.ts`, `sitemap.ts`, 의존성만 바꾼 PR에서 미리보기가 필요하면 커밋 메시지에 `[preview]`를 넣습니다.
- 환경변수만 바꿨으면 지금 운영 중인 배포를 재배포합니다. 건너뛴 배포를 재배포하면 또 건너뛸 수 있습니다.
- 사이트 빌드가 `scripts/` 같은 제외 경로를 읽게 되면 스크립트의 `UNUSED` 목록을 고칩니다.

환경변수는 하나입니다.

| 이름 | 용도 | 없으면 |
|---|---|---|
| `GATE_PASSWORD` | 비밀번호 게이트(`src/lib/gate.ts` 의 `GATED_PATHS`, 지금은 설치 스킬 목록 페이지)의 비밀번호 | 게이트가 잠겨 아무도 못 봅니다 |

값은 Vercel 프로젝트 환경변수에만 두고 저장소에는 넣지 않습니다. 게이트 경로를 늘리면 `src/proxy.ts` 의 `matcher` 에도 같이 넣습니다.
