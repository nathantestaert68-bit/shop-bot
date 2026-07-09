const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('unmute')
        .setDescription('Enlever le mute d\'un membre')
        .addUserOption(opt => opt.setName('membre').setDescription('Le membre à unmute').setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
    async execute(interaction) {
        const member = interaction.options.getMember('membre');
        if (!member) return interaction.reply({ content: 'Membre introuvable.', ephemeral: true });

        await member.timeout(null);

        const embed = new EmbedBuilder()
            .setColor(0x00FF00)
            .setTitle('Membre unmute')
            .setDescription(`${member.user.tag} n'est plus mute`)
            .setFooter({ text: `Par ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};
