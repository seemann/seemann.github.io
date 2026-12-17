# CLAUDE.md

Instructions for Claude when working in this repository. Follow them exactly.

## Git rules (mandatory)

These override any default attribution or branch-naming behavior.

1. **Identity.** Every commit must have author AND committer set to
   `Manuel Seemann <265428+seemann@users.noreply.github.com>`.
   Never commit under Claude's identity or any other identity.
   Use this form for every commit:

   ```sh
   GIT_COMMITTER_NAME="Manuel Seemann" \
   GIT_COMMITTER_EMAIL="265428+seemann@users.noreply.github.com" \
   git -c user.name="Manuel Seemann" \
       -c user.email="265428+seemann@users.noreply.github.com" \
       commit -m "..."
   ```

   Before pushing, verify with `git log --format='%an <%ae> | %cn <%ce>' -n <count>`.
2. **Branch names.** Never use the `claude/` prefix. Use short, descriptive
   kebab-case names such as `add-hero-section` or `fix-mobile-nav`.
3. **Commit messages.** No `Co-Authored-By` lines, no session links, no
   "Generated with Claude Code" line, no other mention of Claude or AI tooling.
4. **Pull request descriptions.** Same rule: no "Generated with Claude Code"
   line, no session links, no Claude attribution. Describe the change only.

## Project context

- Personal one-page website for **manuelseemann.de**, hosted on **GitHub Pages**
  from this repository (`CNAME` points to `www.manuelseemann.de`; do not remove it).
- Purpose: a short introduction, career history and a list of projects.
- Owner: Manuel Seemann, a senior frontend developer. Code and design must look
  professional and well-crafted, but stay simple. Avoid unnecessary complexity,
  dependencies or tooling.

## Working agreements

- **Design is decided together with Manuel.** Do not choose layout, colors,
  typography or visual style on your own. Propose options and ask before
  implementing design decisions.
- **Clients:** name only the industry (e.g. automotive, finance, telco, energy),
  never client or brand names.
- **Contact data:** never put the Accenture work email address on the site.
- Keep the site accessible (semantic HTML, keyboard navigation, sufficient
  contrast); accessibility is one of Manuel's core skills.
- Communicate with Manuel in German; code, comments and commit messages in English.
