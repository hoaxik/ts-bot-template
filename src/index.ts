import "dotenv/config"
import { Client, Events, GatewayIntentBits } from "discord.js"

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

client.login(process.env.BOT_TOKEN)
