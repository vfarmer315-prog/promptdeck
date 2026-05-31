# Contributing to PromptDeck

Thanks for taking the time to contribute! 🙌 Whether it's a bug report, a new
prompt for the starter pack, a UI tweak, or a big feature — it's welcome.

## Ways to contribute

- 🐛 **Report bugs** — open an issue with steps to reproduce.
- 💡 **Suggest features** — open an issue describing the problem you want solved.
- 📝 **Improve docs** — typos and clarity fixes are great first PRs.
- 🧩 **Add starter prompts** — high-quality, broadly useful prompts in
  `src/data/seedPrompts.ts`.
- 🎨 **Code** — fix a bug or build something from the [Roadmap](./README.md#️-roadmap).

## Development setup

```bash
git clone https://github.com/vfarmer315-prog/promptdeck.git
cd promptdeck
npm install
npm run dev
```

Before opening a PR, make sure the project still builds and type-checks:

```bash
npm run build
```

## Pull request workflow

1. Fork the repository.
2. Create a descriptive branch: `git checkout -b feat/command-palette`.
3. Keep changes focused — one logical change per PR.
4. Match the existing code style (TypeScript, functional components, Tailwind).
5. Write a clear PR title and description. Screenshots for UI changes are 💯.

## Commit messages

We loosely follow [Conventional Commits](https://www.conventionalcommits.org/):

```
feat: add command palette
fix: prevent duplicate ids on import
docs: clarify GitHub Pages deployment
```

## Code of Conduct

Be kind and respectful. We're all here to build something useful together.
