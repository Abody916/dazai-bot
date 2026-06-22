import { ContextMenuCommandBuilder, ApplicationCommandType } from 'discord.js';
import { addEmoji } from '../../utils/emojiUtils.js';

export default {
    data: new ContextMenuCommandBuilder()
        .setName('Add Emoji')
        .setType(ApplicationCommandType.Message),

    async execute(interaction) {
        // Must defer immediately before any heavy work
        await interaction.deferReply({ ephemeral: true });

        const message = interaction.targetMessage;
        const emojiMatch = message.content.match(/<(a?):(\w+):(\d+)>/);

        if (!emojiMatch) {
            return await interaction.editReply({ content: "❌ No custom emoji found in that message." });
        }

        const animated = emojiMatch[1] === 'a';
        const name = emojiMatch[2];
        const id = emojiMatch[3];
        const url = `https://cdn.discordapp.com/emojis/${id}.${animated ? 'gif' : 'png'}`;

        // Call the utility function
        const result = await addEmoji(interaction, name, url);
        
        await interaction.editReply({ content: result });
    }
};
