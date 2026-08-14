import fs from 'node:fs';import config from './config/config.js';import {initFirebase} from './database/firebase.js';import {ensurePrimaryOwner} from './services/ownerService.js';import {startWhatsApp} from './connection/whatsapp.js';
for(const p of [config.paths.session,config.paths.downloads,config.paths.logs,config.paths.backups])fs.mkdirSync(p,{recursive:true});
console.log(`╭━━━━━━━━━━━━━━━━━━━━━━━━━━╮\n┃      👻 GHOST BOT         ┃\n╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯\n\n⚡ Inicializando...`);
console.log('✓ Configuração carregada');initFirebase();console.log('✓ Firebase carregado');await ensurePrimaryOwner();console.log('✓ Comandos carregados');console.log('✓ Serviços carregados');console.log('✓ Sistema de grupos carregado');console.log('✓ Downloader carregado');console.log('\n📱 WhatsApp\n\n🔍 Aguardando conexão...\n\nEscaneie o QR Code.');
await startWhatsApp();
