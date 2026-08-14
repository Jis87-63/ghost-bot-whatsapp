export function describeMedia(message){return Object.keys(message?.message||{}).find(k=>k.endsWith('Message'))||'text';}
