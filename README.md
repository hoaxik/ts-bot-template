# ts-bot-template

Minimal Discord bot template in TypeScript, built on discord.js v14.

## Setup

1. Requires Node.js 18 or newer.
2. `npm install`
3. Copy `.env.example` to `.env` and set `BOT_TOKEN` to your bot token from the
   [Discord Developer Portal](https://discord.com/developers/applications).
4. In the portal, under **Bot → Privileged Gateway Intents**, enable
   **Server Members Intent** and **Message Content Intent** (the template requests both).

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Run with live reload (tsx watch) |
| `npm run build` | Compile to `dist/` |
| `npm start` | Run the compiled bot |
| `npm run typecheck` | Type-check without emitting |

## License

ISC
