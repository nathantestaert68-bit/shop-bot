const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('kick')
        .setDescription('Expulser un membre du serveur')
        .addUserOption(opt => opt.setName('membre').setDescription('Le membre à expulser').setRequired(true))
        .addStringOption(opt => opt.setName('raison').setDescription('Raison de l\'expulsion').setRequired(false))
        .setDefaultMemberPermissions(PermissionFlagsBits.KickMembers),
    async execute(interaction) {
        const member = interaction.options.getMember('membre');
        const reason = interaction.options.getString('raison') || 'Aucune raison fournie';

        if (!member) return interaction.reply({ content: 'Membre introuvable.', ephemeral: true });
        if (!member.kickable) return interaction.reply({ content: 'Je ne peux pas expulser ce membre.', ephemeral: true });

        await member.kick(reason);

        const embed = new EmbedBuilder()
            .setColor(0xFFA500)
            .setTitle('Membre expulsé')
            .setDescription(`${member.user.tag} a été expulsé`)
            .addFields({ name: 'Raison', value: reason })
            .setFooter({ text: `Par ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};
