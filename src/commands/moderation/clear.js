const { SlashCommandBuilder, EmbedBuilder, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('clear')
        .setDescription('Supprimer des messages dans le salon')
        .addIntegerOption(opt => opt.setName('nombre').setDescription('Nombre de messages à supprimer (1-100)').setRequired(true).setMinValue(1).setMaxValue(100))
        .setDefaultMemberPermissions(PermissionFlagsBits.ManageMessages),
    async execute(interaction) {
        const amount = interaction.options.getInteger('nombre');
        const messages = await interaction.channel.bulkDelete(amount, true);
        const embed = new EmbedBuilder()
            .setColor(0x00FF00)
            .setTitle('Messages supprimés')
            .setDescription(`${messages.size} messages supprimés dans ${interaction.channel}`)
            .setFooter({ text: `Par ${interaction.user.tag}` })
            .setTimestamp();

        const reply = await interaction.reply({ embeds: [embed] });
        setTimeout(() => reply.delete(), 5000);
    }
};
