import 'dotenv/config';
import {
  Client,
  GatewayIntentBits,
  Interaction,
  Events,
  ButtonInteraction
} from 'discord.js';
import * as hello from './commands/hello.js';

const token = process.env.DISCORD_BOT_TOKEN!;

const client = new Client({ intents: [GatewayIntentBits.Guilds] });

client.once(Events.ClientReady, (c) => {
  console.log(`🤖 Logged in as ${c.user.tag}`);
});

client.on(Events.InteractionCreate, async (interaction: Interaction) => {
  try {
    if (interaction.isChatInputCommand()) {
      if (interaction.commandName === hello.data.name) {
        await hello.execute(interaction);
      }
    } else if (interaction.isButton()) {
      const i = interaction as ButtonInteraction;
      if (i.customId === 'open_console') {
        await i.reply({
          content: 'Open the Activity via the **Apps** menu in this channel (look for your app name).',
          ephemeral: true
        });
      }
    }
  } catch (e) {
    console.error(e);
  }
});

client.login(token);

