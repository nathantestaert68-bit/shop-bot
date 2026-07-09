const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('help')
        .setDescription('Afficher la liste des commandes'),
    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setColor(0x5865F2)
            .setTitle('Shop Bot - Commandes')
            .setDescription('Liste des commandes disponibles')
            .addFields(
                {
                    name: '🛡️ Modération',
                    value: '`/ban` - Bannir un membre\n`/kick` - Expulser un membre\n`/mute` - Mute un membre\n`/unmute` - Enlever le mute\n`/warn` - Avertir un membre\n`/clear` - Supprimer des messages',
                    inline: false
                },
                {
                    name: '🎫 Tickets',
                    value: '`/ticket-setup` - Configurer le système de tickets\n*(boutons pour créer/fermer/claim)*',
                    inline: false
                },
                {
                    name: '⚙️ Utilitaires',
                    value: '`/embed` - Envoyer un embed\n`/say` - Parler en tant que bot\n`/help` - Afficher cette aide',
                    inline: false
                },
                {
                    name: '💡 Infos',
                    value: 'Shop',
                    inline: false
                }
            )
            .setFooter({ text: 'Shop Bot' })
            .setTimestamp();

        await interaction.reply({ embeds: [embed] });
    }
};
