# Working on Axel’s Lab

This is the portfolio repository. Ship Game has its own checkout. Read `CLAUDE.md` for the site structure, accessibility conventions, and publishing rules.

Use the versions in `.mise.toml`. Run `mise install`, then `mise exec -- pnpm install --frozen-lockfile`. Start the site with `mise exec -- pnpm dev` and stop it with Ctrl-C. Run `mise exec -- pnpm validate` before publishing. Build with `BASE_PATH=/mylair mise exec -- pnpm build` to check the GitHub Pages URLs. Local development and builds require no provider credentials.

On the shared Mac, select the contributor’s checkout, check `git var GIT_AUTHOR_IDENT`, and use `git gh api user --jq .login` to confirm the GitHub account. Use a short-lived branch for edits.

When refreshing tools, review the upstream changelogs for the versions between the current lockfile and the proposed one. Check peer requirements, run `pnpm outdated` and `pnpm audit`, then verify the homepage, a project detail page, and its images under the production base path.
