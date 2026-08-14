export async function withTyping(sock,jid,fn){try{await sock.sendPresenceUpdate('composing',jid);return await fn();}finally{try{await sock.sendPresenceUpdate('paused',jid);}catch{}}}
