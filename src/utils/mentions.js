export const mentionText=jid=>`@${(jid||'').split('@')[0]}`;
export const extractMentionedJids=message=>message?.message?.extendedTextMessage?.contextInfo?.mentionedJid||[];
