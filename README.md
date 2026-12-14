<p align="center">
  <img src=".github/logo.svg" width="480" alt="Agenda Barber">
</p>

# Agenda Barber

SaaS de agendamento para barbearias. Cada barbearia tem o próprio link público para os clientes marcarem horário, e o dono gerencia agenda, horários de funcionamento, bloqueios e clientes fixos, com aviso no WhatsApp a cada agendamento ou cancelamento.

## Stack

- Front-end: React com Vite e React Router
- Back-end: Node.js com Express, Zod, JWT e Argon2
- Banco: Supabase (PostgreSQL), com várias barbearias no mesmo banco
- WhatsApp pela Evolution API
- Deploy: Vercel (front) e Render (back)

## Arquitetura

- `frontend/`: páginas públicas (`/b/<slug>`) e painel do dono
- `backend/src`: `routes`, `controllers`, `services`, `repositories`, `validators` e `middlewares`
- `backend/db/migrations`: estrutura do banco, incluindo o multi-barbearia
- `evolution/`: Docker Compose da Evolution API
- Guias em `DEPLOY.md`, `GUIA-OPERACAO.md` e `EVOLUTION-LOCAL.md`

## Comandos

| Comando | Para que serve |
| :-- | :-- |
| `cd backend && npm run dev` | sobe a API em modo desenvolvimento |
| `cd frontend && npm run dev` | sobe o front-end |
| `node backend/scripts/create-barbershop.js "Nome" slug "Dono" email senha telefone` | cadastra uma barbearia nova e o dono |
| `docker compose -f evolution/docker-compose.yml up -d` | sobe a Evolution API para o WhatsApp |
