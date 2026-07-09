const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('embed')
        .setDescription('Envoyer un embed personnalisé')
        .addStringOption(opt => opt.setName('titre').setDescription('Titre de l\'embed').setRequired(true))
        .addStringOption(opt => opt.setName('description').setDescription('Description de l\'embed').setRequired(true))
        .addStringOption(opt => opt.setName('couleur').setDescription('Couleur hex (ex: #FF0000)').setRequired(false))
        .addStringOption(opt => opt.setName('footer').setDescription('Footer de l\'embed').setRequired(false))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
    async execute(interaction) {
        const title = interaction.options.getString('titre');
        const description = interaction.options.getString('description');
        const color = interaction.options.getString('couleur') || '#5865F2';
        const footer = interaction.options.getString('footer') || null;

        const embed = new EmbedBuilder()
            .setColor(parseInt(color.replace('#', ''), 16))
            .setTitle(title)
            .setDescription(description)
            .setTimestamp();

        if (footer) embed.setFooter({ text: footer });

        await interaction.channel.send({ embeds: [embed] });
        await interaction.reply({ content: 'Embed envoyé.', ephemeral: true });
    }
};
