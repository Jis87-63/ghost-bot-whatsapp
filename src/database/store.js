import {firebase} from './firebase.js';
const mem=new Map();
const getMem=p=>mem.get(p); const setMem=(p,v)=>mem.set(p,v);
export async function get(path,fallback=null){if(firebase.isEnabled()){const s=await firebase.ref(path).get();return s.exists()?s.val():fallback;}return getMem(path)??fallback;}
export async function set(path,value){if(firebase.isEnabled())return firebase.ref(path).set(value);setMem(path,value);}
export async function update(path,value){const cur=await get(path,{});return set(path,{...cur,...value});}
export async function push(path,value){if(firebase.isEnabled())return firebase.ref(path).push(value);const id=`local_${Date.now()}_${Math.random().toString(36).slice(2,8)}`;await set(`${path}/${id}`,value);return {key:id};}
