const { SlashCommandBuilder, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require('discord.js');

module.exports = {
    data: new SlashCommandBuilder()
        .setName('ticket-setup')
        .setDescription('Créer le panneau de création de tickets')
        .addChannelOption(opt => opt.setName('salon').setDescription('Salon où mettre le panneau').setRequired(true))
        .addRoleOption(opt => opt.setName('support').setDescription('Rôle support qui aura accès aux tickets').setRequired(true))
        .addStringOption(opt => opt.setName('message').setDescription('Message personnalisé du panneau').setRequired(false))
        .setDefaultMemberPermissions(PermissionFlagsBits.Administrator),
    async execute(interaction, client) {
        const channel = interaction.options.getChannel('salon');
        const supportRole = interaction.options.getRole('support');
        const customMessage = interaction.options.getString('message') || 'Cliquez sur le bouton ci-dessous pour créer un ticket.';

        const embed = new EmbedBuilder()
            .setColor(0x5865F2)
            .setTitle('Créer un ticket')
            .setDescription(customMessage)
            .setFooter({ text: 'Shop Tickets' })
            .setTimestamp();

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('create_ticket')
                    .setLabel('Créer un ticket')
                    .setStyle(ButtonStyle.Primary)
                    .setEmoji('🎫')
            );

        const msg = await channel.send({ embeds: [embed], components: [row] });

        client.ticketConfigs.set(interaction.guildId, {
            supportRoleId: supportRole.id,
            panelMessageId: msg.id,
            panelChannelId: channel.id,
            ticketCount: 0
        });

        const ok = new EmbedBuilder()
            .setColor(0x00FF00)
            .setDescription(`Panneau de tickets créé dans ${channel} avec le rôle ${supportRole}`);

        await interaction.reply({ embeds: [ok], ephemeral: true });
    }
};
