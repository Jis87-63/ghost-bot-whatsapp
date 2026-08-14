export async function analyze(url){return {platform:'generic',url,title:'Conteúdo detectado',duration:'desconhecida'};}
export async function download(){throw new Error('Downloader generic requer integração/API real configurada.');}
