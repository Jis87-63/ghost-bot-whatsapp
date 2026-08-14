import config from '../config/config.js';import {get,set} from '../database/store.js';import {normalizePhone} from '../utils/formatter.js';
export async function ensurePrimaryOwner(){const n=normalizePhone(config.ownerNumber);await set(`owners/${n}`,{phone:n,role:'PRIMARY_OWNER',createdAt:new Date().toISOString()});return n;}
export const isPrimaryOwner=p=>normalizePhone(p)===normalizePhone(config.ownerNumber);
export async function isOwner(p){const n=normalizePhone(p);return isPrimaryOwner(n)||!!(await get(`owners/${n}`,null));}
export async function addOwner(p,by){const n=normalizePhone(p);await set(`owners/${n}`,{phone:n,role:'OWNER',addedBy:normalizePhone(by),createdAt:new Date().toISOString()});return n;}
export async function delOwner(p){const n=normalizePhone(p);if(isPrimaryOwner(n))throw new Error('Não é possível remover o owner principal.');await set(`owners/${n}`,null);return n;}
export async function listOwners(){return Object.values(await get('owners',{})).filter(Boolean);}
