export async function analyze(url){return {platform:'instagram',url,title:'Conteúdo detectado',duration:'desconhecida'};}
export async function download(){throw new Error('Downloader instagram requer integração/API real configurada.');}
