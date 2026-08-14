import {defaultPlans} from '../config/plans.js';import {box} from '../utils/formatter.js';
export const plans=()=>defaultPlans;
export const plansText=()=>box('💰 PLANOS',`🥉 BASIC\nAutomação básica\nModeração\nBoas-vindas\n\n🥈 PRO\nMais grupos\nMais recursos\nDownloader\nAutomação avançada\n\n🥇 PREMIUM\nTodos os recursos\nMais grupos\nPersonalização avançada\nSuporte prioritário`);
