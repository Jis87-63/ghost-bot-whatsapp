import {isUrl} from '../utils/validators.js';import {box} from '../utils/formatter.js';
export function identifyPlatform(url){if(/youtu\.be|youtube\.com/i.test(url))return 'youtube';if(/tiktok\.com/i.test(url))return 'tiktok';if(/instagram\.com/i.test(url))return 'instagram';return 'generic';}
export async function analyzeDownload(input){if(!isUrl(input))throw new Error('Envie um link válido.');return {platform:identifyPlatform(input),title:'Conteúdo detectado',duration:'desconhecida',url:input,notice:'Download real depende de adaptador/API compatível com os termos da plataforma.'};}
export const downloadFoundText=i=>box('✅ ENCONTRADO',`🎬 Título:\n${i.title}\n\n⏱️ Duração:\n${i.duration}\n\nPlataforma: ${i.platform}\n\nEscolha:\n\n1️⃣ Vídeo\n2️⃣ Áudio\n\n⚠️ ${i.notice}`);
