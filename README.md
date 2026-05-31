<div align="center">

# 🪄 PromptDeck

### Your AI prompts, finally organized.

**A local-first workbench to save, template, and instantly reuse your best AI prompts — with `{{variables}}`, search, tags, and one-click copy.**

[![Made with React](https://img.shields.io/badge/React-18-149eca?logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-5-646cff?logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)

[**Live Demo**](https://vfarmer315-prog.github.io/promptdeck/) · [Report Bug](https://github.com/vfarmer315-prog/promptdeck/issues) · [Request Feature](https://github.com/vfarmer315-prog/promptdeck/issues)

</div>

---

## ✨ Preview

> Replace the image below with a real screenshot or GIF after you deploy.
> Drop the file into `docs/` and update the path — a good hero image is the single
> biggest driver of stars.

<div align="center">

<!-- ![PromptDeck screenshot](./docs/preview.png) -->

`📸 Add your screenshot here → docs/preview.png`

</div>

---

## 🎯 Why PromptDeck?

If you use ChatGPT, Claude, or any AI tool seriously, your best prompts end up
scattered across notes apps, chat history, screenshots, and random text files.
You rewrite the same prompt for the tenth time. You lose the *one* that worked.

**PromptDeck is a clean, fast home for your prompts** — reusable, searchable, and
template-driven. No account, no server, no tracking. Everything lives in your
browser.

## 🔥 Highlights

- 🧩 **`{{variable}}` templates** — write a prompt once with placeholders, then
  fill them in via a form and copy the finished result. No more find-and-replace.
- 🗂️ **Categories & tags** — organize by Writing, Coding, Study, Social Media,
  Productivity, and your own tags.
- 🔍 **Instant search** — fuzzy-match across titles, bodies, and tags as you type.
- ⭐ **Favorites** — pin the prompts you reach for daily.
- 📋 **One-click copy** — copy the raw prompt, or the rendered version with
  variables filled in. Works even on non-HTTPS pages.
- 💾 **Local-first** — saved to `localStorage`; your data never leaves the device.
- 🔁 **Import / Export** — back up or move your whole deck as a single JSON file.
- 🌗 **Light / dark mode** — respects your system preference, remembers your choice.
- 📱 **Fully responsive** — works great from phone to ultrawide.
- 🎁 **Starter pack included** — 12 genuinely useful prompts so it’s never empty.

## 👤 Who is it for?

- **AI power users** who keep reusing and tweaking the same prompts
- **Content creators & 自媒体** who need repeatable templates (threads, scripts, 小红书)
- **Students** building study, coding, and writing workflows
- Anyone who wants a tidy, private prompt library that just works

## 🛠️ Tech Stack

| Layer | Choice | Why |
| --- | --- | --- |
| Framework | **React 18** | Component model, huge ecosystem |
| Language | **TypeScript** | Type safety, better DX |
| Build | **Vite 5** | Instant dev server, tiny builds |
| Styling | **Tailwind CSS 3** | Fast, consistent, themeable |
| Icons | **lucide-react** | Clean, lightweight SVG icons |
| Storage | **localStorage** | Zero backend, fully private |

No backend. No database. No API keys. Ships as static files.

## 🚀 Quick Start

```bash
# 1. Clone
git clone https://github.com/vfarmer315-prog/promptdeck.git
cd promptdeck

# 2. Install dependencies (Node 18+ recommended)
npm install

# 3. Start the dev server
npm run dev
# → open http://localhost:5173

# 4. Build for production
npm run build && npm run preview
```

## 🧑‍💻 Usage Example

1. Click **New prompt** and write a body using placeholders:

   ```text
   Write a {{count}}-post X thread about "{{topic}}".
   Start with a strong hook and end with a clear takeaway.

   Notes:
   """
   {{notes}}
   """
   ```

2. PromptDeck auto-detects `count`, `topic`, and `notes` as variables.
3. Click **Fill & copy**, enter your values, watch the live preview update,
   then hit **Copy prompt** and paste it into your favorite AI tool. 🎉

## 🌍 Deployment

PromptDeck is a static site — deploy it anywhere in minutes.

<details>
<summary><strong>Vercel</strong> (recommended, zero config)</summary>

1. Push this repo to GitHub.
2. Import it on [vercel.com](https://vercel.com/new).
3. Framework preset: **Vite**. Build: `npm run build`. Output: `dist`. Done.
</details>

<details>
<summary><strong>Netlify</strong></summary>

Build command `npm run build`, publish directory `dist`.
</details>

<details>
<summary><strong>GitHub Pages</strong></summary>

Build with the repo name as base path, then deploy `dist`:

```bash
VITE_BASE_PATH=/promptdeck/ npm run build
```

Then publish the `dist/` folder (e.g. via the `gh-pages` branch or GitHub Actions).
</details>

## 📁 Project Structure

```
promptdeck/
├── public/                 # Static assets (favicon)
├── src/
│   ├── components/         # UI components (Header, Sidebar, PromptCard, modals…)
│   ├── hooks/              # usePrompts, useLocalStorage, useTheme, useClipboard
│   ├── lib/                # template engine + import/export helpers
│   ├── data/               # seed (starter) prompts
│   ├── types.ts            # shared types & categories
│   ├── App.tsx             # app shell & state wiring
│   └── main.tsx            # entry point
├── index.html
├── tailwind.config.js
├── vite.config.ts
└── package.json
```

## 🗺️ Roadmap

- [ ] Keyboard shortcuts (⌘K command palette, quick copy)
- [ ] Folders / nested collections
- [ ] Prompt version history
- [ ] Optional one-click "Run with AI" (bring-your-own API key, stored locally)
- [ ] Shareable read-only deck links
- [ ] PWA / offline install
- [ ] Community prompt gallery

Have an idea? [Open an issue](https://github.com/vfarmer315-prog/promptdeck/issues)!

## 🤝 Contributing

Contributions are welcome and appreciated! See [CONTRIBUTING.md](./CONTRIBUTING.md)
for the workflow. In short:

1. Fork the repo & create a branch: `git checkout -b feat/your-feature`
2. Make your changes (`npm run dev`, keep `npm run build` passing)
3. Commit with a clear message and open a Pull Request

## 📄 License

[MIT](./LICENSE) © PromptDeck contributors

---

<div align="center">

### ⭐ If PromptDeck saves you time, consider giving it a star — it genuinely helps others discover it!

**[⬆ Back to top](#-promptdeck)**

</div>

---

<details>
<summary>🇨🇳 中文简介</summary>

### PromptDeck —— 让你的 AI 提示词井井有条

**一个本地优先的提示词工作台：保存、模板化、即点即用你最好的 AI 提示词。**

如果你经常用 ChatGPT / Claude，最好的提示词往往散落在备忘录、聊天记录、截图里，
用的时候找不到、又得重写。PromptDeck 给提示词一个干净、快速、私密的家。

**核心功能：**

- 🧩 `{{变量}}` 模板：写一次带占位符的提示词，用时填空即可生成最终文本
- 🗂️ 分类与标签：写作 / 编程 / 学习 / 自媒体 / 效率，自由打标签
- 🔍 实时搜索、⭐ 收藏、📋 一键复制
- 💾 数据存在浏览器本地，不上传、不追踪
- 🔁 一键导入 / 导出 JSON，方便备份和换设备
- 🌗 浅色 / 深色模式，📱 完美适配手机

**本地运行：**

```bash
git clone https://github.com/vfarmer315-prog/promptdeck.git
cd promptdeck
npm install
npm run dev   # 打开 http://localhost:5173
```

纯静态站点，可一键部署到 Vercel / Netlify / GitHub Pages。

> 如果它帮你省了时间，欢迎点个 ⭐ Star 支持一下！

</details>
