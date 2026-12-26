const fs = require('fs/promises');
const path = require('path');

function writeFilesPlugin() {
  return {
    name: 'write-files-plugin',
    async postBuild({outDir}) {
      await fs.writeFile(path.join(outDir, 'early.json'), '{}');
      // Stands for real work, such as building a search index
      await new Promise((resolve) => setTimeout(resolve, 5000));
      await fs.writeFile(path.join(outDir, 'late.json'), '{}');
    },
  };
}

module.exports = {
  title: 'PWA postBuild repro',
  url: 'https://example.com',
  baseUrl: '/',
  presets: [['classic', {docs: false, blog: false}]],
  plugins: [
    [
      '@docusaurus/plugin-pwa',
      {pwaHead: [{tagName: 'link', rel: 'manifest', href: '/manifest.json'}]},
    ],
    writeFilesPlugin,
  ],
};
