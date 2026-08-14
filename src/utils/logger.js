import fs from 'node:fs';import path from 'node:path';import config from '../config/config.js';
fs.mkdirSync(config.paths.logs,{recursive:true});
const redact=v=>String(v??'').replace(/-----BEGIN PRIVATE KEY-----[\s\S]*?-----END PRIVATE KEY-----/g,'[REDACTED_PRIVATE_KEY]').replace(/(api[_-]?key|token|secret|password)[:=]\s*[^\s,}]+/gi,'$1=[REDACTED]');
const write=(level,msg,meta={})=>{const line=JSON.stringify({ts:new Date().toISOString(),level,msg:redact(msg),meta:JSON.parse(redact(JSON.stringify(meta)))}); console[level==='error'?'error':'log'](line); fs.appendFileSync(path.join(config.paths.logs,'ghost.log'),line+'\n');};
export const logger={info:(m,meta)=>write('info',m,meta),warn:(m,meta)=>write('warn',m,meta),error:(m,meta)=>write('error',m,meta)};
