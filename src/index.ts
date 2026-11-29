import "dotenv/config"
import { Client, Events, GatewayIntentBits } from "discord.js"

const token = process.env.BOT_TOKEN
if (!token) {
    console.error("BOT_TOKEN is not set. Copy .env.example to .env and fill it in.")
    process.exit(1)
}

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.GuildMembers,
        GatewayIntentBits.MessageContent,
    ],
})

client.once(Events.ClientReady, (c) => {
    console.log(`Logged in as ${c.user.tag}`)
})

client.on(Events.Error, (error) => {
    console.error("Client error:", error)
})

process.on("unhandledRejection", (reason) => {
    console.error("Unhandled rejection:", reason)
})

client.login(token).catch((error: unknown) => {
    console.error("Failed to log in:", error)
    process.exit(1)
})

const shutdown = (signal: NodeJS.Signals) => {
    console.log(`Received ${signal}, shutting down`)
    client.destroy().finally(() => process.exit(0))
}

process.once("SIGINT", shutdown)
process.once("SIGTERM", shutdown)
