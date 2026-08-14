import {set,get} from '../database/store.js';import {normalizePhone} from '../utils/formatter.js';
export async function createRental(phone,plan){const n=normalizePhone(phone);const data={clientId:n,phone:n,planId:plan.id,startedAt:new Date().toISOString(),expiresAt:null,status:'PENDING',groupsLimit:plan.groupsLimit,features:plan.features,paymentStatus:'PENDING'};await set(`rentals/${n}`,data);return data;}
export const getRental=phone=>get(`rentals/${normalizePhone(phone)}`,null);
