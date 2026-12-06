@AGENTS.md

# Claude Code

- Navigate with the TypeScript LSP (definitions, references) when reliable; otherwise targeted `rg`. Read line ranges, not whole files.
- Use Context7 before relying on library APIs or options not already used in this repo.
- Do not spawn subagents for this repository's routine tasks; it is small enough to handle inline.
- The user can run `/update-portfolio` for content changes; otherwise follow the verification table in `AGENTS.md`. Built-in `/code-review`, `/security-review` and `/simplify` cover reviews.
- Keep progress updates and the final summary brief: changed files and the checks that ran.
- Ask a question only when a missing requirement blocks a sound implementation; otherwise make a reasonable, task-scoped assumption.
