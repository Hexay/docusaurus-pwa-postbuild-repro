const fs = require('fs');

const sw = fs.readFileSync('build/sw.js', 'utf8');
let missing = false;

for (const file of ['early.json', 'late.json']) {
  const inBuild = fs.existsSync(`build/${file}`);
  const inPrecache = sw.includes(file);
  console.log(`${file}: in build: ${inBuild}, in sw.js precache: ${inPrecache}`);
  missing ||= inBuild && !inPrecache;
}

process.exitCode = missing ? 1 : 0;
