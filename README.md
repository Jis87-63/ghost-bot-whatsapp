# GHOST WhatsApp Automation

Sistema Node.js modular para automação WhatsApp com Baileys, Firebase Admin SDK e foco em Termux/Android.

## Análise técnica

1. **Arquitetura proposta:** entrada em `src/index.js`, conexão em `src/connection`, handlers de eventos em `src/handlers`, regras em `src/services`, persistência em `src/database`, menus em `src/menus` e utilitários reutilizáveis em `src/utils`.
2. **Dependências:** `@whiskeysockets/baileys` para WhatsApp Web, `firebase-admin` para Realtime Database, `dotenv`, `qrcode-terminal` e `pino`. O projeto evita dependências pesadas/opcionais para reduzir falhas e custo de instalação no Termux. Em 14/08/2026, a consulta via npm da rede local retornou 403, então a versão foi conferida por fontes públicas: Baileys `7.0.0-rc14` e Firebase Admin `14.2.0`.
3. **Estrutura:** segue a árvore solicitada, com `secret/keys`, `session`, `downloads`, `logs`, `backups` e módulos pequenos.
4. **Fluxo de conexão:** `npm start` carrega `.env`, Firebase, owner, cria sessão multi-arquivo e mostra QR no terminal. Se desconectar, reconecta até limite; logout definitivo exige apagar `session/`.
5. **Fluxo de mensagens:** o bot ignora mensagens normais em grupo, exceto prefixo, privado, owner ou contexto de comando. Privado novo recebe menu comercial.
6. **Permissões:** owner principal vem de `OWNER_NUMBER`; owners adicionais ficam em `owners/`; admins são consultados na metadata do grupo; comandos críticos validam no servidor.
7. **Firebase:** dados em `owners/`, `users/`, `clients/`, `groups/`, `groupSettings/`, `plans/`, `rentals/`, `trials/`, `payments/`, `downloads/`, `automations/`, `support/`, `logs/`. Sem service account, inicia em modo degradado local para não quebrar instalação.
8. **Teste:** `.teste` ou `.testar` cria trial de 2 dias (`TRIAL_DAYS`) com `startedAt`, `expiresAt`, `status` e recursos.
9. **Aluguel:** estrutura pronta para `BASIC`, `PRO`, `PREMIUM`, com status `ACTIVE`, `EXPIRED`, `SUSPENDED`, `TRIAL`, `PENDING`.
10. **Downloader:** identifica plataforma e prepara o fluxo. Downloads reais exigem adaptador/API legalmente permitida; o sistema não burla proteções nem remove marcas d'água.
11. **Plano de implementação:** fases 1-10 foram materializadas como base funcional e extensível: conexão, comandos, menus, moderação, boas-vindas/despedida, Firebase, downloader, trial, planos/aluguel e pagamentos preparados.

## Instalação no Termux do zero

1. Instale o Termux pelo F-Droid.
2. Abra o Termux e rode:

```bash
pkg update
pkg upgrade
pkg install nodejs
pkg install git
pkg install nano
pkg install python
```

3. Verifique versões:

```bash
node --version
npm --version
git --version
```

Recomendado: Node.js 20 ou superior.

4. Clone o repositório privado:

```bash
git clone URL_DO_REPOSITORIO
cd ghost-whatsapp-automation
npm install --omit=optional
```

## Configuração

```bash
cp .env.example .env
nano .env
```

Valores principais:

```env
OWNER_NUMBER=258871009140
BOT_NAME=GHOST BOT
COMMAND_PREFIX=.
TRIAL_DAYS=2
FIREBASE_PROJECT_ID=slayer-bot-pro-v2
FIREBASE_DATABASE_URL=https://slayer-bot-pro-v2-default-rtdb.firebaseio.com
FIREBASE_SERVICE_ACCOUNT_PATH=./secret/keys/firebase.json
```

## Firebase Admin SDK

A configuração Web do Firebase não é credencial administrativa. Para backend use Service Account:

1. Firebase Console > Configurações do projeto > Contas de serviço.
2. Gere uma nova chave privada.
3. Baixe o JSON.
4. Salve localmente como:

```bash
nano secret/keys/firebase.json
```

Cole o JSON completo. Nunca envie esse arquivo para o Git. `.gitignore` protege `secret/keys/*.json` e mantém apenas exemplos.

> **Importante:** se uma private key foi compartilhada em conversa, issue, commit, print ou qualquer canal fora do servidor, revogue essa chave no Firebase Console e gere uma nova. Mesmo em repositório privado, a prática correta é nunca colocar service account real no código.

### Configuração automática do Firebase sem editar arquivo manualmente

Se quiser criar `secret/keys/firebase.json` sem abrir o `nano`, use uma variável temporária. O valor não entra no Git:

```bash
export FIREBASE_SERVICE_ACCOUNT_JSON='{"type":"service_account","project_id":"slayer-bot-pro-v2","private_key":"SUA_PRIVATE_KEY","client_email":"SEU_CLIENT_EMAIL"}'
npm run setup:firebase
unset FIREBASE_SERVICE_ACCOUNT_JSON
```

Ou em base64, mais seguro para quebras de linha:

```bash
base64 -w 0 secret/keys/firebase.json > /tmp/firebase.b64
export FIREBASE_SERVICE_ACCOUNT_BASE64="$(cat /tmp/firebase.b64)"
npm run setup:firebase
unset FIREBASE_SERVICE_ACCOUNT_BASE64
```

Também é possível usar:

```bash
export GOOGLE_APPLICATION_CREDENTIALS=/caminho/para/firebase.json
```

## Primeira execução

```bash
npm start
```

Você verá:

```text
╭━━━━━━━━━━━━━━━━━━━━━━━━━━╮
┃      👻 GHOST BOT         ┃
╰━━━━━━━━━━━━━━━━━━━━━━━━━━╯

⚡ Inicializando...
✓ Configuração carregada
✓ Firebase carregado
✓ Comandos carregados
✓ Serviços carregados
✓ Sistema de grupos carregado
✓ Downloader carregado

📱 WhatsApp
🔍 Aguardando conexão...
Escaneie o QR Code.
```

Abra o WhatsApp > Aparelhos conectados > Conectar aparelho e escaneie o QR Code.

## Manter ativo no Termux

Instale `tmux`:

```bash
pkg install tmux
tmux new -s ghost
npm start
```

Para sair sem parar: `CTRL+B`, depois `D`.
Para voltar:

```bash
tmux attach -t ghost
```

Para parar o bot: `CTRL+C`.

## Reiniciar, atualizar e sessão

Reiniciar:

```bash
npm start
```

Atualizar:

```bash
git pull
npm install --omit=optional
npm start
```

Apagar sessão e gerar novo QR:

```bash
npm run clean:session
npm start
```

## Backup e restauração

Comando pelo WhatsApp:

```text
.backup
```

Backup manual seguro (não inclui sessão nem secrets):

```bash
mkdir -p backups
tar --exclude='./secret' --exclude='./session' --exclude='./downloads' --exclude='./logs' -czf backups/ghost-config.tar.gz .env src package.json README.md
```

Restaurar:

```bash
tar -xzf backups/ghost-config.tar.gz
npm install --omit=optional
npm start
```

## Logs e diagnóstico

```bash
npm run doctor
cat logs/ghost.log
npm run check
```

Se `npm install` falhar no Termux:

```bash
pkg update
pkg upgrade
pkg install nodejs git python make clang
npm cache clean --force
npm install --omit=optional
```

Se o QR não aparecer, apague `session/` e tente novamente. Se desconectar por logout, uma nova sessão precisa ser criada.

## Comandos WhatsApp

### Sistema
- `.menu`
- `.ping`
- `.status`
- `.info`
- `.owner`
- `.suporte`

### Owner
- `.owners`
- `.addowner NUMERO`
- `.delowner NUMERO`
- `.grupos`
- `.grupo N`
- `.grupo atual`
- `.grupo limpar`
- `.grupo abrir`
- `.grupo fechar`
- `.grupo mensagem "texto"`
- `.backup`

### Moderação
- `.antilink on/off`
- `.antispam on/off`
- `.antifoto on/off`
- `.antivideo on/off`
- `.antiaudio on/off`
- `.antidoc on/off`
- `.antisticker on/off`
- `.warn @user`

### Comercial
- `.teste`
- `.planos`
- `.suporte`

### Downloader
- `.baixar https://...`

## Imagem do menu

O arquivo `src/assets/ghost-menu.svg` é uma arte pronta para o menu. Para enviar como imagem pelo WhatsApp, converta para PNG no Termux se desejar:

```bash
pkg install librsvg
rsvg-convert src/assets/ghost-menu.svg -o src/assets/ghost-menu.png
```

A descrição/caption é o texto do menu de comandos. O bot envia automaticamente `src/assets/ghost-menu.png` quando existir; se só houver o SVG, ele envia o menu como texto. Para personalizar letras/estilo, edite o SVG ou gere um PNG novo com sua arte.

## Comandos úteis de manutenção

```bash
npm run doctor
npm run clean:session
npm run clean:downloads
npm run check
```

## Segurança

- Não commitar `.env`.
- Não commitar `secret/keys/firebase.json`.
- Não commitar `session/`.
- Não imprimir private keys, tokens ou senhas.
- Não confiar em permissões vindas do usuário; tudo é validado no servidor.

## Arquivos importantes

- `src/index.js`: inicialização.
- `src/connection/whatsapp.js`: Baileys e sessão.
- `src/handlers/messageHandler.js`: decisão de responder ou ignorar.
- `src/handlers/commandHandler.js`: comandos centrais.
- `src/services/permissionService.js`: permissões.
- `src/database/firebase.js`: Firebase Admin SDK.
- `secret/keys/`: exemplos e local seguro para chaves reais.
