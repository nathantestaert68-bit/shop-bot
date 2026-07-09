const { SlashCommandBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('say')
        .setDescription('Envoyer un message en tant que le bot')
        .addStringOption(opt => opt.setName('message').setDescription('Le message à envoyer').setRequired(true))
        .addChannelOption(opt => opt.setName('salon').setDescription('Salon où envoyer (défaut: ce salon)').setRequired(false))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
    async execute(interaction) {
        const message = interaction.options.getString('message');
        const channel = interaction.options.getChannel('salon') || interaction.channel;

        await channel.send(message);
        await interaction.reply({ content: 'Message envoyé.', ephemeral: true });
    }
};
