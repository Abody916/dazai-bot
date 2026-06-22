import { AttachmentBuilder } from 'discord.js';
import axios from 'axios';

/**
 * Fetches data from a given URL and returns it as a Buffer.
 * @param {string} url - The URL to fetch data from.
 * @returns {Promise<Buffer>} - The fetched data as a buffer.
 */
async function getBufferFromUrl(url) {
    const response = await axios.get(url, { responseType: 'arraybuffer' });
    return Buffer.from(response.data, 'binary');
}

/**
 * Adds a custom emoji to the guild.
 * @param {object} interaction - The Discord interaction object.
 * @param {string} name - The name to assign to the emoji.
 * @param {string} url - The URL of the emoji image.
 */
export async function addEmoji(interaction, name, url) {
    try {
        const buffer = await getBufferFromUrl(url);
        const emoji = await interaction.guild.emojis.create({
            attachment: buffer,
            name: name
        });
        return `✅ Emoji successfully added: ${emoji}`;
    } catch (error) {
        console.error('Error adding emoji:', error);
        return "❌ Failed to add the emoji.";
    }
}

/**
 * Adds a custom sticker to the guild.
 * @param {object} interaction - The Discord interaction object.
 * @param {string} name - The name to assign to the sticker.
 * @param {string} url - The URL of the sticker image.
 */
export async function addSticker(interaction, name, url) {
    try {
        const buffer = await getBufferFromUrl(url);
        const attachment = new AttachmentBuilder(buffer, { name: 'sticker.png' });
        
        const sticker = await interaction.guild.stickers.create({
            file: attachment,
            name: name,
            tags: 'dazai'
        });
        return `✅ Sticker successfully added: ${sticker.name}`;
    } catch (error) {
        console.error('Error adding sticker:', error);
        return "❌ Failed to add the sticker.";
    }
}
