# plugin-pwa: files written late in `postBuild` are missing from the precache

Docusaurus runs all `postBuild` hooks at the same time. `@docusaurus/plugin-pwa` lists the output folder in its own hook, so
files that another plugin writes after that are left out of the service worker, without a warning.

```sh
npm install
npm run repro
```

The plugin in `docusaurus.config.js` writes `early.json` immediately and `late.json` after 5 seconds.

**Expected:** both files are in the precache list of `build/sw.js`.

**Actual:**

```
early.json: in build: true, in sw.js precache: true
late.json: in build: true, in sw.js precache: false
```
