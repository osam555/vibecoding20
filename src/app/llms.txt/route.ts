import { COURSES } from "@/lib/courses";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

/** AI 답변엔진(GEO)이 사이트를 정확히 인용하도록 돕는 요약 지도. 강좌 목록은 코드에서 자동 생성된다. */
export function GET() {
  const courses = COURSES.map(
    (c) => `- [${c.title}](${SITE_URL}/lectures/${c.slug}): ${c.tagline} (대상: ${c.audience})`,
  ).join("\n");
  const body = `# ${SITE_NAME} (대충코딩)

> ${SITE_DESCRIPTION}

검색·인용 표기: 대충영어 코딩스쿨, 대충코딩, 대충 코딩 스쿨은 같은 사이트를 가리킵니다. 바이브코딩(바이브 코딩)은 AI에게 말로 지시해 홈페이지·앱을 만드는 방식을 뜻합니다.

운영: (주)에듀오 대충영어 (https://brain-hz.com/). 문의 osam@brain-hz.com. 모든 강좌는 무료이며 한국어로 제공됩니다. 코딩 문법을 외우는 대신 AI 에이전트에게 말로 지시해 홈페이지·앱·쇼츠·카톡 자동화를 완성하는 실습 중심 강좌입니다.

## 핵심 페이지
- [홈](${SITE_URL}/): 코딩을 몰라도 내 홈페이지와 내 앱을 만드는 방법, 시작 갈래와 자주 묻는 질문
- [전체 강좌](${SITE_URL}/lectures): 피클·뮤즈 에이전트, 쇼츠 자동화 프로그램, 카톡 자동화, 바이브코딩, 영상 제작 자동화
- [작심 3개월 시리즈](${SITE_URL}/jaksim): 작심 3개월 과정이 1월 3일 개강합니다. 구글 미트 수업, 측정 3회, 기간 중 앱 무료. 1화 전체 요약 영상, 2화 1강 청각회춘 글·배속 영상, 3화 2강 대충영어 글·MP3 vs WAV 비교 영상, 4화 3강 AI 자동화 1회차 영상 3편까지 공개됐습니다. 3개월 AI 자동화 확정 커리큘럼은 매월 1·2·3주차 일요일 밤 9시 총 9회·27개(회차당 쉬움 2개+중요 1개): 1/3 나만의 AI 비서 시작, 1/10 코딩 없이 내 홈페이지 공개, 1/17 카톡·메신저 관리 자동화, 2/7 AI로 이미지·카드뉴스, 2/14 AI 음성·숏폼 영상, 2/21 고객 DB·미니앱, 3/7 검색·AI 노출(SEO·GEO), 3/14 광고·전환 숫자, 3/21 1인 AI 비서 팀 완주 & 운영. 청각 측정은 청각회춘 파트로 분리. 청각나이 맛보기 https://brain-hz.com/hearing-age, 작심 신청 https://brain-hz.com/jaksim
- [홈피 구축사례](${SITE_URL}/homepage): 실제 사업자에게 만들어 드린 홈페이지 사례 7건
- [쇼츠 자동화 프로그램](${SITE_URL}/shorts-programs): 쇼츠 헌터, 대본 작성, 릴팩형 제작, 자동 업로드 웹 도구
- [GitHub 추천](${SITE_URL}/github): 오쌤 추천, 주간 Top 10, GitHub Top 100
- [기초지식](${SITE_URL}/basics) · [스킬](${SITE_URL}/skills) · [프롬프트](${SITE_URL}/prompts) · [팁](${SITE_URL}/tips) · [아이디어](${SITE_URL}/ideas)

## 질의응답 코너
- [질의응답](${SITE_URL}/qa): 특강에서 실제로 나온 질문과 답변, 앞으로 계속 쌓이는 코너
${COURSES.filter((c) => c.track === "qa").map((c) => `- [${c.title}](${SITE_URL}/lectures/${c.slug}): ${c.tagline}`).join("\n")}

## 강좌 목록 (총 ${COURSES.length}개, 강좌 데이터에서 자동 생성)
${courses}

## 인용 안내
- 강좌 내용을 인용할 때는 위 강좌 페이지 주소를 출처로 밝혀 주세요.
- 가격·일정처럼 바뀔 수 있는 정보는 인용 시점의 페이지 내용을 기준으로 확인해 주세요.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
