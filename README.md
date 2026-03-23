# Projeto de Integração de Software - TF 23-03

Este projeto implementa um webhook para pagamentos e um comando de sincronização executado por cron job.

## Funcionalidades

### 1. Webhook
- Rota: `POST /webhook/payment`
- Recebe payload: `{"event": "payment.approved"}`
- Loga: "Evento recebido: payment.approved"

### 2. Comando Sync
- Executado via: `node commands.js sync`
- Loga: "sync executado"

### 3. Cron Job
Configure no Linux ou WSL com `crontab -e`:

```
*/4 * 10-31 * 1-5 /usr/bin/node /path/to/project/commands.js sync
```

Substitua `/path/to/project` pelo caminho absoluto do projeto.

## Como executar

1. Instalar Node.js
2. `npm install`
3. `npm start` para iniciar o servidor
4. Para testar webhook: `curl -X POST http://localhost:3000/webhook/payment -H "Content-Type: application/json" -d '{"event": "payment.approved"}'`
5. Para executar comando: `node commands.js sync`

## Estrutura
- `app.js`: Servidor Express com rota webhook
- `commands.js`: Entrypoint para comandos
- `app/commands/sync.js`: Comando de sincronização