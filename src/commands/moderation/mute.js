const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('mute')
        .setDescription('Mute un membre (timeout)')
        .addUserOption(opt => opt.setName('membre').setDescription('Le membre à mute').setRequired(true))
        .addIntegerOption(opt => opt.setName('minutes').setDescription('Durée en minutes').setRequired(true).setMinValue(1).setMaxValue(40320))
        .addStringOption(opt => opt.setName('raison').setDescription('Raison du mute').setRequired(false))
        .setDefaultMemberPermissions(PermissionFlagsBits.ModerateMembers),
    async execute(interaction) {
        const member = interaction.options.getMember('membre');
        const minutes = interaction.options.getInteger('minutes');
        const reason = interaction.options.getString('raison') || 'Aucune raison fournie';

        if (!member) return interaction.reply({ content: 'Membre introuvable.', ephemeral: true });
        if (!member.moderatable) return interaction.reply({ content: 'Je ne peux pas mute ce membre.', ephemeral: true });

        const duration = minutes * 60 * 1000;
        await member.timeout(duration, reason);

        const embed = new EmbedBuilder()
            .setColor(0xFFDD00)
            .setTitle('Membre mute')
            .setDescription(`${member.user.tag} a été mute pour ${minutes} minutes`)
            .addFields({ name: 'Raison', value: reason })
            .setFooter({ text: `Par ${interaction.user.tag}` })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};
