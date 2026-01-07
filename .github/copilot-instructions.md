# Copilot instructions for this repository

## Quick summary
- Repository currently contains only a `css` file (no src, README, or build configs found).
- Project purpose and primary language/framework are not discoverable from files. Folder name suggests a Portuguese-language "Immigração" app.

## Goals for an AI collaborator
- Help establish and maintain a clear repo structure and dev workflow.
- Ask clarifying questions early when essential metadata or commands (build/test/run) are missing.
- Prefer minimal, reversible changes; open PRs with clear descriptions and tests where applicable.

## First actions an agent should take
1. Look for missing top-level artifacts: `README.md`, `package.json` / `pyproject.toml` / `pom.xml`, build/test scripts. If any are missing, create a short placeholder and add a TODO in the README asking maintainers to fill in specifics.
2. If a language/framework is not obvious, ask the maintainers: what is the primary language, how do you build/run/tests, and which files contain the app entrypoint?
3. Use Portuguese for user-facing messages and commit summaries when repository hints (folder names, existing commit language) indicate maintainers prefer Portuguese; otherwise use English.

## Conventions & automated guidance
- Keep commits small and focused; include a short title and a 1–2 sentence body in PR descriptions.
- If adding new code, include tests and a brief explanation in the PR description about how to run them.
- Follow simple CSS/HTML/JS linting if introducing frontend code; add a basic `lint` script to package.json if creating a Node-based workflow.

## Examples & snippets
- Add a placeholder README snippet to help maintainers fill in missing info:

  ```md
  # Project name
  Short description (what this repo is for)
  
  ## How to run
  - Build: <command>
  - Run: <command>
  - Tests: <command>
  ```

- Example commit message style:
  - feat: add README placeholder and initial Copilot instructions
  - fix: correct styles in main.css

## When to ask for help (priority signals)
- Missing build/test/run commands or language/runtime version.
- Unclear or absent code ownership and review process.
- Conflicting files or unclear directory layout.

## Files to check or update (when they exist)
- `README.md` — central place to capture project intent and developer workflows.
- `package.json` / `pyproject.toml` / `pom.xml` / `.csproj` — infer build/test commands from these.
- `.github/workflows` — look here for CI patterns to follow.

---

If you'd like, I can:
- Create a short `README.md` placeholder and link to this instructions file, or
- Open a PR with the `.github/copilot-instructions.md` and a short `README.md` asking for missing details.

Please tell me whether you prefer English or Portuguese for user-facing files and PR descriptions, and whether I should add a placeholder README now.