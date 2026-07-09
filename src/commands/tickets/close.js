const { EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    name: 'close',
    async execute(interaction) {
        if (!interaction.channel.name.startsWith('ticket-')) {
            return interaction.reply({ content: 'Ce salon n\'est pas un ticket.', ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setColor(0xFF0000)
            .setTitle('Ticket fermé')
            .setDescription(`Ticket fermé par ${interaction.user.tag}. Suppression dans 5 secondes.`)
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
        setTimeout(() => interaction.channel.delete(), 5000);
    }
};
