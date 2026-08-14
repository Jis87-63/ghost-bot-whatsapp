export const isUrl=t=>/^https?:\/\//i.test(t||'');
export const parseOnOff=v=>v==='on'?true:v==='off'?false:null;
