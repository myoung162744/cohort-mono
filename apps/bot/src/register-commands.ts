import 'dotenv/config';
import { REST, Routes } from 'discord.js';
import { data as hello } from './commands/hello.js';

const appId = process.env.DISCORD_APP_ID!; // same as client_id
const guildId = process.env.DEV_GUILD_ID!; // your test server ID
const token = process.env.DISCORD_BOT_TOKEN!;

const rest = new REST({ version: '10' }).setToken(token);

async function main() {
  await rest.put(Routes.applicationGuildCommands(appId, guildId), {
    body: [hello.toJSON()]
  });
  console.log('✅ Registered guild commands');
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});

