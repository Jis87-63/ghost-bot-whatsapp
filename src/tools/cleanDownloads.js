import fs from 'node:fs';
import path from 'node:path';
import config from '../config/config.js';

fs.mkdirSync(config.paths.downloads, { recursive: true });
const now = Date.now();
let removed = 0;
for (const file of fs.readdirSync(config.paths.downloads)) {
  const full = path.join(config.paths.downloads, file);
  const stat = fs.statSync(full);
  if (stat.isFile() && now - stat.mtimeMs > config.limits.downloadTtlMs) {
    fs.rmSync(full, { force: true });
    removed += 1;
  }
}
console.log(`✅ Limpeza concluída. Arquivos removidos: ${removed}`);
