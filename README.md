# lab-core

What the ECE lab sites share: the theme's components and styles, the config helpers (sidebar, link previews, redirects) and the offline-app check. Each site keeps its own pages, colours and one-off components. A fix made here reaches a site when that site moves to the new version, so nothing changes on its own.

## Use it in a site

`.vitepress/config.mts`

```ts
import { experimentEdges, labVite, linkPreviews, sidebar } from '@ece-birzeit/lab-core/config'
// ...
vite: labVite(),
```

`.vitepress/theme/index.ts`

```ts
import { ContinueReading, JumpToProcedure, SiteFooter } from '@ece-birzeit/lab-core/theme'
import Checklist from '@ece-birzeit/lab-core/theme/components/Checklist.vue' // only some sites use it
import '@ece-birzeit/lab-core/theme/course-icon.css' // home icon and sidebar bottom groups
import './custom.css' // after lab-core, so the site's own styles win
```

`package.json`: `"smoke-test:pwa": "smoke-test-pwa"`

## What is here

| Folder | Holds |
| --- | --- |
| `config/` | `lab.mts` (sidebar from the pages, redirects), `og.mts` (link-preview images), `index.mts` (what sites import) |
| `theme/` | `base.css` and the components; each one's options are described at its top |
| `bin/` | `smoke-test-pwa`, which checks that installed copies of a site still update |
| `scripts/build.mjs` | turns `config/` into `dist/`, because Node doesn't run TypeScript from `node_modules` |

## Change something

1. Edit it here and run `npm pack`.
2. In a site, run `npm i -D ../lab-core/ece-birzeit-lab-core-<version>.tgz`, then `npm run build`, and look at the pages. Don't commit that local path.
3. Raise `version` in `package.json`, commit, and publish the `.tgz` as a release.
4. Point each site at the new release in its own pull request.

Every pull request here is built and tested with all four labs and the [lab template](https://github.com/ECE-Birzeit/lab-template) (`.github/workflows/test.yml`), and `main` only takes changes that pass. The test uses each lab as it is now, so keep old options working: a change that needs the sites edited at the same time will fail. When a new lab starts using lab-core, add it to the list in that file.

Code only one site needs belongs in that site. Move it here when a second site wants it.
