# How to roll back huyportfolio.com

## How this site is hosted (important)

- **Host:** Netlify, project **`curious-beijinho-41110a`** (shown as "huyportfolio.com" in the Netlify dashboard), team "huy-nguyen190603's team".
- **Deploys are manual.** The site is NOT connected to GitHub. Pushing or merging to `main` does **not** change the live site.
  The live site only changes when a built `dist` folder is uploaded to that Netlify project (Netlify Drop or `netlify deploy --prod`).
- The other Netlify projects (`dainty-malabi-77cdbc`, `lambent-druid-920f81`, `astounding-figolla-c89bc3`) are old copies with no domain. Ignore them.

## The fallback

| What | Where |
|---|---|
| Live version before Portfolio v2 | Netlify deploy **`68a5c3e363528bdba62173c5`** (published Aug 20, 2025) |
| Its source code | Git tag **`v1-live-2026-11-26`** (rebuilding it produces the identical file `assets/index-DBiD5lhZ.js`) |
| Old version, viewable any time | https://68a5c3e363528bdba62173c5--curious-beijinho-41110a.netlify.app |

## Option A: roll back the live site (fastest, about 1 minute, no code needed)

1. Go to https://app.netlify.com and open the project **curious-beijinho-41110a**.
2. Open **Deploys**.
3. Click the deploy from **Aug 20, 2025** (ID `68a5c3e3…`).
4. Click **"Publish deploy"**. huyportfolio.com goes back to that version within seconds.

Same thing from the terminal:

```
netlify api restoreSiteDeploy --data '{"site_id":"56b705a1-e7d3-4b9b-b2aa-23c2492d3759","deploy_id":"68a5c3e363528bdba62173c5"}'
```

## Option B: rebuild the old version from the code

```
git checkout v1-live-2026-11-26
npm ci
npm run build
netlify deploy --prod --dir dist --site 56b705a1-e7d3-4b9b-b2aa-23c2492d3759
git checkout portfolio-v2
```

## Option C: undo the code on GitHub (only affects the repo, not the live site)

- **Safe:** `git revert -m 1 <merge-commit>` on `main`, then push. This adds a new commit that undoes the merge and keeps history.
- **Rewrites history (needs Huy's explicit OK first):** `git reset --hard v1-live-2026-11-26` on `main` + force-push.

After changing the code, remember the live site only updates after a new Netlify deploy (Option B).
