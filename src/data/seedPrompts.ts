import type { Prompt } from "../types";

/**
 * Curated starter prompts shipped with a fresh deck. They double as real,
 * usable content and as a demo of the `{{variable}}` templating feature.
 *
 * `id`s are stable strings so re-seeding never creates duplicates, and the
 * timestamps are spread out so the default "recent" sort looks natural.
 */
const base = Date.UTC(2024, 0, 1);
const day = 86_400_000;

function seed(
  index: number,
  data: Omit<Prompt, "createdAt" | "updatedAt">,
): Prompt {
  const ts = base + index * day;
  return { ...data, createdAt: ts, updatedAt: ts };
}

export const SEED_PROMPTS: Prompt[] = [
  seed(0, {
    id: "seed-blog-outline",
    title: "Blog post outline generator",
    category: "writing",
    favorite: true,
    tags: ["blog", "outline", "seo"],
    note: "Great first step before drafting any article.",
    body: `You are an experienced content strategist.
Create a detailed outline for a blog post titled "{{title}}".

Target audience: {{audience}}
Primary keyword: {{keyword}}
Desired tone: {{tone}}

Return:
1. A compelling H1 and 3 alternative titles
2. A 2-sentence meta description
3. 5–7 H2 sections, each with 2–3 bullet sub-points
4. A short call-to-action idea`,
  }),
  seed(1, {
    id: "seed-rewrite-clear",
    title: "Rewrite for clarity",
    category: "writing",
    favorite: false,
    tags: ["editing", "clarity"],
    body: `Rewrite the text below so it is clearer and more concise, while keeping the original meaning and a {{tone}} tone. Fix grammar, remove filler, and prefer short sentences.

Text:
"""
{{text}}
"""`,
  }),
  seed(2, {
    id: "seed-code-review",
    title: "Senior code review",
    category: "coding",
    favorite: true,
    tags: ["review", "best-practices"],
    note: "Paste a diff or a function to get focused feedback.",
    body: `Act as a senior {{language}} engineer reviewing a pull request.
Review the code below and report:

- Correctness bugs or edge cases that may break
- Readability and naming issues
- Performance concerns
- One concrete refactor suggestion

Be specific and reference line snippets. Code:
\`\`\`{{language}}
{{code}}
\`\`\``,
  }),
  seed(3, {
    id: "seed-explain-code",
    title: "Explain this code to a beginner",
    category: "coding",
    favorite: false,
    tags: ["learning", "explain"],
    body: `Explain the following code to someone who is new to programming.
Use a simple analogy, then go line by line in plain language. Avoid jargon; when you must use a term, define it briefly.

\`\`\`
{{code}}
\`\`\``,
  }),
  seed(4, {
    id: "seed-regex",
    title: "Build a regular expression",
    category: "coding",
    favorite: false,
    tags: ["regex", "utility"],
    body: `Write a regular expression that matches: {{requirement}}

Provide:
1. The regex itself
2. A plain-English explanation of each part
3. Two matching and two non-matching examples`,
  }),
  seed(5, {
    id: "seed-study-feynman",
    title: "Feynman-style study explainer",
    category: "study",
    favorite: true,
    tags: ["learning", "exam"],
    note: "Turn any confusing topic into something you actually understand.",
    body: `Teach me "{{topic}}" using the Feynman technique.

1. Explain it as if I am {{level}}.
2. Use one everyday analogy.
3. List the 3 most common misconceptions.
4. Give me 3 quick self-check questions (with answers hidden at the end).`,
  }),
  seed(6, {
    id: "seed-study-flashcards",
    title: "Generate spaced-repetition flashcards",
    category: "study",
    favorite: false,
    tags: ["flashcards", "memory"],
    body: `Create {{count}} flashcards to help me memorise the key facts about "{{topic}}".
Format each as:
Q: <question>
A: <concise answer>

Focus on the highest-yield facts a student would be tested on.`,
  }),
  seed(7, {
    id: "seed-x-thread",
    title: "Turn notes into an X (Twitter) thread",
    category: "social",
    favorite: true,
    tags: ["twitter", "thread", "growth"],
    note: "Feed it rough notes; get a ready-to-post thread.",
    body: `Turn the notes below into an engaging X thread of {{count}} posts about "{{topic}}".

Rules:
- Post 1 must be a strong hook (no hashtags).
- Each post under 280 characters.
- Use line breaks for readability.
- End with a clear takeaway and a soft call-to-action.

Notes:
"""
{{notes}}
"""`,
  }),
  seed(8, {
    id: "seed-xiaohongshu",
    title: "小红书爆款文案",
    category: "social",
    favorite: false,
    tags: ["小红书", "文案", "中文"],
    note: "中文内容创作者常用：一键生成种草风文案。",
    body: `你是一位资深小红书运营。请围绕主题「{{topic}}」写一篇种草风格的笔记。

要求：
- 标题党但不浮夸，带 1-2 个 emoji
- 正文 150-300 字，口语化、有真实感
- 分点呈现卖点
- 结尾引导互动（评论/收藏）
- 附 5 个相关话题标签（#开头）`,
  }),
  seed(9, {
    id: "seed-youtube-script",
    title: "Short video script (Reels / Shorts)",
    category: "social",
    favorite: false,
    tags: ["video", "script", "shorts"],
    body: `Write a {{seconds}}-second short-video script about "{{topic}}" for {{platform}}.

Structure:
- HOOK (first 3 seconds, pattern interrupt)
- VALUE (2–3 punchy points)
- PAYOFF / CTA
Include on-screen text suggestions in [brackets] and keep spoken lines tight.`,
  }),
  seed(10, {
    id: "seed-email-reply",
    title: "Professional email reply",
    category: "productivity",
    favorite: false,
    tags: ["email", "work"],
    body: `Draft a {{tone}} reply to the email below. Keep it under {{words}} words, get to the point quickly, and end with a clear next step.

Email I received:
"""
{{email}}
"""`,
  }),
  seed(11, {
    id: "seed-weekly-plan",
    title: "Weekly planning assistant",
    category: "productivity",
    favorite: true,
    tags: ["planning", "focus"],
    note: "Run every Sunday night.",
    body: `Help me plan my week. My main goal is: {{goal}}.
I have roughly {{hours}} focused hours available.

Produce:
1. The 3 most important outcomes for the week
2. A day-by-day suggested breakdown (Mon–Sun)
3. Two things I should say no to
4. One reflection question for Friday`,
  }),
];
