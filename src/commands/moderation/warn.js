const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('warn')
        .setDescription('Avertir un membre')
        .addUserOption(opt => opt.setName('membre').setDescription('Le membre à avertir').setRequired(true))
        .addStringOption(opt => opt.setName('raison').setDescription('Raison de l\'avertissement').setRequired(true))
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
    async execute(interaction) {
        const member = interaction.options.getMember('membre');
        const reason = interaction.options.getString('raison');

        if (!member) return interaction.reply({ content: 'Membre introuvable.', ephemeral: true });

        const embed = new EmbedBuilder()
            .setColor(0xFFDD00)
            .setTitle('Avertissement')
            .setDescription(`${member.user.tag} a été averti`)
            .addFields({ name: 'Raison', value: reason })
            .setFooter({ text: `Par ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });

        try {
            await member.send({ embeds: [
                new EmbedBuilder()
                    .setColor(0xFFDD00)
                    .setTitle(`Avertissement - ${interaction.guild.name}`)
                    .setDescription(`Raison: ${reason}`)
                    .setTimestamp()
            ]});
        } catch {}
    }
};
