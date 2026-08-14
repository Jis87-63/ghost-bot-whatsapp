import fs from 'node:fs';
import config from '../config/config.js';

fs.rmSync(config.paths.session, { recursive: true, force: true });
fs.mkdirSync(config.paths.session, { recursive: true });
console.log('✅ Sessão apagada. Rode npm start para gerar um novo QR Code.');
