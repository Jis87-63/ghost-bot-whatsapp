import fs from 'node:fs';import config from '../config/config.js';
console.log('GHOST Doctor');console.log('Node',process.version);console.log('Env existe:',fs.existsSync('.env'));console.log('Firebase service account:',fs.existsSync(config.firebase.serviceAccountPath));console.log('Session dir:',fs.existsSync(config.paths.session));console.log('Logs dir:',fs.existsSync(config.paths.logs));
