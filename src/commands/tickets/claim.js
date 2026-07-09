const { EmbedBuilder } = require('discord.js');

module.exports = {
    name: 'claim',
    async execute(interaction) {
        if (!interaction.channel.name.startsWith('ticket-')) {
            return interaction.reply({ content: 'Ce salon n\'est pas un ticket.', ephemeral: true });
        }

        const embed = new EmbedBuilder()
            .setColor(0x00FF00)
            .setTitle('Ticket claim')
            .setDescription(`Ticket pris en charge par ${interaction.user.tag}`)
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};
