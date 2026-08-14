export async function analyze(url){return {platform:'youtube',url,title:'Conteúdo detectado',duration:'desconhecida'};}
export async function download(){throw new Error('Downloader youtube requer integração/API real configurada.');}
