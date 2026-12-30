// What a site's .vitepress/config.mts imports from lab-core.
import { fileURLToPath } from 'node:url'

export * from './lab.mts'
export { linkPreviews, render, type PreviewOptions } from './og.mts'

// The Vite settings the shared theme needs: `vite: labVite()`, or merge it with the site's own.
export function labVite() {
  return {
    resolve: {
      alias: [
        // "On this page" with foldable sections
        { find: /^.*\/VPDocAsideOutline\.vue$/, replacement: fileURLToPath(new URL('../theme/components/CollapsibleOutline.vue', import.meta.url)) },
      ],
    },
    // The theme ships as .vue and .ts source, so Vite has to compile it
    ssr: { noExternal: ['@ece-birzeit/lab-core'] },
    optimizeDeps: { exclude: ['@ece-birzeit/lab-core'] },
  }
}
