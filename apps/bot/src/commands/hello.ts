import {
  SlashCommandBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  ChatInputCommandInteraction
} from 'discord.js';

export const data = new SlashCommandBuilder()
  .setName('hello')
  .setDescription('Say hi and open the cohort console');

export async function execute(interaction: ChatInputCommandInteraction) {
  const row = new ActionRowBuilder<ButtonBuilder>().addComponents(
    new ButtonBuilder()
      .setCustomId('open_console')
      .setLabel('Open Cohort Console')
      .setStyle(ButtonStyle.Primary)
  );

  await interaction.reply({
    content: `👋 Hey ${interaction.user.username}!` ,
    components: [row],
    ephemeral: true
  });
}

