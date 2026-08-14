import {get,set,update} from '../database/store.js';
export async function getGroupSettings(jid){return await get(`groupSettings/${jid}`,{antilink:false,antispam:false,antifoto:false,antivideo:false,antiaudio:false,antidoc:false,antisticker:false,bemvindo:true,despedida:true,warnLimit:3});}
export async function setGroupSetting(jid,key,value){await update(`groupSettings/${jid}`,{[key]:value,updatedAt:new Date().toISOString()});}
export async function saveGroup(meta){await set(`groups/${meta.id}`,{id:meta.id,subject:meta.subject,participantsCount:meta.participants?.length||0,updatedAt:new Date().toISOString()});}
export async function listGroups(sock){const groups=await sock.groupFetchAllParticipating();return Object.values(groups);}
