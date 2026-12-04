# Working on Axel’s Lab

This is the portfolio repository. Ship Game has its own checkout. Read `CLAUDE.md` for the site structure, accessibility conventions, and publishing rules.

Use the versions in `.mise.toml`. Run `mise install`, then `mise exec -- pnpm install --frozen-lockfile`. Start the site with `mise exec -- pnpm dev` and stop it with Ctrl-C. Run `mise exec -- pnpm validate` before publishing. Build with `BASE_PATH=/mylair mise exec -- pnpm build` to check the GitHub Pages URLs. Local development and builds require no provider credentials.

On the shared Mac, select the contributor’s checkout, check `git var GIT_AUTHOR_IDENT`, and use `git gh api user --jq .login` to confirm the GitHub account. Use a short-lived branch for edits.

When refreshing tools, review the upstream changelogs for the versions between the current lockfile and the proposed one. Check peer requirements, run `pnpm outdated` and `pnpm audit`, then verify the homepage, a project detail page, and its images under the production base path.

## Build and browser diagnostics

From this checkout run `mise exec -- pnpm observe` to build for `/mylair` and test the generated Pages files in Chromium. Install Chromium once with `mise exec -- pnpm exec playwright install chromium`. To inspect an existing build, run `mise exec -- pnpm smoke:pages`. It also accepts the directory of an extracted Pages artifact. The static check uses a temporary loopback port and returns a failing exit status for a browser exception, console error, failed request, HTTP error or failed assertion.

Use `mise exec -- pnpm dev` for interactive work at `http://127.0.0.1:5174` and Ctrl-C to stop it. This project’s preview defaults to 4174. Both ports are strict. Pass `--port <free-port>` for another checkout. Vite forwards browser warnings, console errors, uncaught exceptions and unhandled rejections to the dev terminal.

Each build, dev server and preview keeps its own run log under `.dev-logs/`. Follow `vite-dev.log` while editing or read `vite-build.log` for compiler output and elapsed time. The smoke command prints a timestamped JSONL path with the project name, navigation responses, browser diagnostics, timings and final result. These files are local. CI keeps its Pages diagnostics for seven days.
