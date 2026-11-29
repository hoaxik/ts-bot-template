<div align="center">

# 🤖 ts-bot-template

**A clean, minimal starting point for Discord bots in TypeScript.**

Clone it, drop in your token, and start writing features instead of boilerplate.

[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![discord.js](https://img.shields.io/badge/discord.js-v14-5865F2?logo=discord&logoColor=white)](https://discord.js.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%E2%89%A518-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![License: ISC](https://img.shields.io/badge/License-ISC-blue.svg)](LICENSE)

</div>

---

## ✨ What's inside

- ⚡ **discord.js v14** with typed `GatewayIntentBits` and `Events` enums
- 🔥 **Live reload** in development via `tsx watch`
- 🔐 **Token check on startup**: a missing `BOT_TOKEN` fails fast with a clear message
- 🛡️ **Error handling** for login failures, client errors and unhandled rejections
- 🧹 **Graceful shutdown** on `SIGINT` / `SIGTERM`
- 📐 **Strict TypeScript** config, with `.editorconfig` for consistent formatting

## 🚀 Quick start

```bash
git clone https://github.com/hoaxik/ts-bot-template.git my-bot
cd my-bot
npm install
cp .env.example .env   # then paste your token into .env
npm run dev
```

You should see:

```text
Logged in as YourBot#1234
```

## 🔑 Getting a bot token

1. Open the [Discord Developer Portal](https://discord.com/developers/applications) and click **New Application**.
2. Go to **Bot** → **Reset Token**, copy it, and set it in `.env`:

   ```env
   BOT_TOKEN=your-bot-token-here
   ```

3. Under **Bot → Privileged Gateway Intents**, enable:
   - **Server Members Intent**
   - **Message Content Intent**
4. Invite the bot: **OAuth2 → URL Generator**, tick `bot`, pick the permissions you need, and open the generated link.

> [!WARNING]
> Never commit your `.env` file. It's already in `.gitignore`. If a token leaks, reset it in the portal right away.

## 📜 Scripts

| Command | Description |
| :--- | :--- |
| `npm run dev` | Start the bot with live reload |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm start` | Run the compiled bot from `dist/` |
| `npm run typecheck` | Type-check without emitting files |

## 🗂️ Project structure

```text
ts-bot-template/
├── src/
│   └── index.ts      # Client setup, events, startup & shutdown
├── .env.example      # Environment variable template
├── tsconfig.json     # Strict TypeScript config (Node16 modules)
└── package.json
```

## 🧩 Next steps

- Add slash commands with `SlashCommandBuilder` and `client.on(Events.InteractionCreate, …)`
- Drop intents you don't use from `src/index.ts`. Fewer intents means less traffic and no privileged-intent approval.
- Split features into `src/commands/` and `src/events/` as the bot grows

## 🛠️ Troubleshooting

<details>
<summary><b><code>BOT_TOKEN is not set</code></b></summary>

You haven't created `.env` yet, or the variable is empty. Run `cp .env.example .env` and paste your token.
</details>

<details>
<summary><b><code>TokenInvalid</code> / <code>Failed to log in</code></b></summary>

The token is wrong or was reset. Generate a new one under **Bot → Reset Token**.
</details>

<details>
<summary><b><code>Used disallowed intents</code></b></summary>

Enable **Server Members Intent** and **Message Content Intent** in the portal, or remove them from the `intents` list in `src/index.ts`.
</details>

## 📄 License

[ISC](LICENSE) © hoaxik
