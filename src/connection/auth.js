import {useMultiFileAuthState} from '@whiskeysockets/baileys';import config from '../config/config.js';
export const loadAuth=()=>useMultiFileAuthState(config.paths.session);
