const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ban')
        .setDescription('Bannir un membre du serveur')
        .addUserOption(opt => opt.setName('membre').setDescription('Le membre à bannir').setRequired(true))
        .addStringOption(opt => opt.setName('raison').setDescription('Raison du bannissement').setRequired(false))
        .setDefaultMemberPermissions(PermissionFlagsBits.BanMembers),
    async execute(interaction) {
        const member = interaction.options.getMember('membre');
        const reason = interaction.options.getString('raison') || 'Aucune raison fournie';

        if (!member) return interaction.reply({ content: 'Membre introuvable.', ephemeral: true });
        if (!member.bannable) return interaction.reply({ content: 'Je ne peux pas bannir ce membre.', ephemeral: true });

        await member.ban({ reason });

        const embed = new EmbedBuilder()
            .setColor(0xFF0000)
            .setTitle('Membre banni')
            .setDescription(`${member.user.tag} a été banni`)
            .addFields({ name: 'Raison', value: reason })
            .setFooter({ text: `Par ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};
