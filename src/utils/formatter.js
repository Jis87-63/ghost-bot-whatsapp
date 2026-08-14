export const box=(title,body)=>`╭━━〔 ${title} 〕━━╮\n\n${body}\n\n╰━━━━━━━━━━━━━━━━━━━━━━╯`;
export const jidToPhone=jid=>(jid||'').split('@')[0].replace(/\D/g,'');
export const normalizePhone=v=>(v||'').toString().replace(/\D/g,'');
export const formatMs=ms=>{if(ms<=0)return '0h';const h=Math.floor(ms/36e5),d=Math.floor(h/24);return d?`${d}d ${h%24}h`:`${h}h`;};
