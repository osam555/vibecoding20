import ReactMarkdown, { type Components, type Options } from "react-markdown";
import remarkCjkFriendly from "remark-cjk-friendly";
import remarkGfm from "remark-gfm";
import rehypeRaw from "rehype-raw";
import { HearingFrequencyTest } from "@/components/HearingFrequencyTest";
import { JaksimCta } from "@/components/JaksimCta";

type PromptSeqMap = Record<string, number>;

/**
 * Inject `id="prompt-{promptId}"` anchors on prompt-box divs.
 * Optionally inject `data-seq` attribute when seqMap is provided.
 */
function injectPromptAnchors(html: string, seqMap?: PromptSeqMap): string {
  return html.replace(
    /<div\s+(class="prompt-box[^"]*")\s+(data-prompt="([^"]+)")/g,
    (_match, cls, dataPrompt, promptId) => {
      const seqAttr = seqMap && seqMap[promptId] != null ? ` data-seq="${seqMap[promptId]}"` : "";
      return `<div id="prompt-${promptId}" ${cls} ${dataPrompt}${seqAttr}`;
    },
  );
}

/**
 * Inject seq number into the prompt-box-badge text.
 * Changes "프롬프트 6-1" to "#12 프롬프트 6-1" when seq is available.
 */
function injectSeqBadge(html: string, seqMap?: PromptSeqMap): string {
  if (!seqMap) return html;
  return html.replace(
    /<span class="prompt-box-badge">(프롬프트 ([^<]+))<\/span>/g,
    (_match, _full, promptId) => {
      const seq = seqMap[promptId.trim()];
      if (seq == null) return _match;
      return `<span class="prompt-box-badge"><span class="prompt-seq-num">#${seq}</span> 프롬프트 ${promptId}</span>`;
    },
  );
}

/**
 * remarkCjkFriendly: 표준 마크다운은 `**깃(Git)**은`처럼 괄호·따옴표 뒤에 한글 조사가 붙으면 굵은 글씨로 보지 않는다.
 * singleTilde: `1~4단계 … 5~8단계`의 물결표 두 개를 취소선으로 읽지 않게 한다. 취소선은 `~~`로만 쓴다.
 * 시험: npm run build && npm run test:content
 */
const REMARK_PLUGINS: Options["remarkPlugins"] = [[remarkGfm, { singleTilde: false }], remarkCjkFriendly];

/** 넓은 표는 페이지가 아니라 표 안에서만 옆으로 민다. */
const COMPONENTS: Components = {
  table: ({ children }) => (
    <div className="overflow-x-auto">
      <table>{children}</table>
    </div>
  ),
  // 강의 본문에 둔 위젯 자리(`<div data-widget="...">`)는 그 자리에 맞는 컴포넌트로 바꿔 그린다.
  div: ({ node, children, ...props }) => {
    void node; // react-markdown 내부 노드 — DOM으로 넘기지 않는다.
    if ((props as Record<string, unknown>)["data-widget"] === "hearing-frequency-test") {
      return <HearingFrequencyTest />;
    }
    if ((props as Record<string, unknown>)["data-widget"] === "jaksim-cta") {
      return <JaksimCta />;
    }
    return <div {...props}>{children}</div>;
  },
};

export function Markdown({
  children,
  seqMap,
}: {
  children: string;
  seqMap?: PromptSeqMap;
}) {
  const processed = injectSeqBadge(injectPromptAnchors(children, seqMap), seqMap);

  return (
    <div className="prose-lesson">
      <ReactMarkdown remarkPlugins={REMARK_PLUGINS} rehypePlugins={[rehypeRaw]} components={COMPONENTS}>
        {processed}
      </ReactMarkdown>
    </div>
  );
}

