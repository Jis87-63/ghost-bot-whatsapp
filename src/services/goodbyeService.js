import {box} from '../utils/formatter.js';import {mentionText} from '../utils/mentions.js';
export async function sendGoodbye(sock,jid,user){await sock.sendMessage(jid,{text:box('👋 ATÉ LOGO',`${mentionText(user)} deixou o grupo.\n\nEsperamos vê-lo novamente! 👋`),mentions:[user]});}
