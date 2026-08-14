import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const target = path.resolve('secret/keys/firebase.json');
const source = process.env.FIREBASE_SERVICE_ACCOUNT_JSON || process.env.FIREBASE_SERVICE_ACCOUNT_BASE64;

function fail(message) {
  console.error(`❌ ${message}`);
  process.exit(1);
}

if (!source) {
  fail('Defina FIREBASE_SERVICE_ACCOUNT_JSON ou FIREBASE_SERVICE_ACCOUNT_BASE64 antes de rodar npm run setup:firebase.');
}

const raw = process.env.FIREBASE_SERVICE_ACCOUNT_BASE64
  ? Buffer.from(source, 'base64').toString('utf8')
  : source;

let parsed;
try {
  parsed = JSON.parse(raw);
} catch {
  fail('O conteúdo informado não é um JSON válido.');
}

for (const key of ['type', 'project_id', 'private_key', 'client_email']) {
  if (!parsed[key]) fail(`Campo obrigatório ausente na service account: ${key}`);
}

fs.mkdirSync(path.dirname(target), { recursive: true });
fs.writeFileSync(target, `${JSON.stringify(parsed, null, 2)}\n`, { mode: 0o600 });
console.log(`✅ Service Account criada em ${target}`);
console.log('🔒 Arquivo protegido pelo .gitignore. Não compartilhe e não envie para Git.');
