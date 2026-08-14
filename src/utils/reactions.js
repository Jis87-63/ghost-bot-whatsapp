export const reactions={search:'🔍',processing:'⏳',success:'✅',error:'❌',music:'🎵',video:'🎬',image:'🖼️',download:'⬇️'};
export async function react(sock,msg,emoji){try{await sock.sendMessage(msg.key.remoteJid,{react:{text:emoji,key:msg.key}});}catch{}}
