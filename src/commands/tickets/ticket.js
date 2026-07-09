const { ChannelType, EmbedBuilder, ActionRowBuilder, ButtonBuilder, ButtonStyle, PermissionFlagsBits } = require('discord.js');

module.exports = {
    name: 'ticket',
    async execute(interaction, client) {
        const config = client.ticketConfigs.get(interaction.guildId);
        if (!config) return interaction.reply({ content: 'Système de tickets pas configuré.', ephemeral: true });

        const existingChannel = interaction.guild.channels.cache.find(c => c.topic?.includes(interaction.user.id));
        if (existingChannel) {
            return interaction.reply({ content: `Vous avez déjà un ticket: ${existingChannel}`, ephemeral: true });
        }

        config.ticketCount++;
        const ticketName = `ticket-${config.ticketCount}`;

        const supportRole = interaction.guild.roles.cache.get(config.supportRoleId);
        const everyoneRole = interaction.guild.roles.everyone;

        const channel = await interaction.guild.channels.create({
            name: ticketName,
            type: ChannelType.GuildText,
            topic: `Ticket de ${interaction.user.id}`,
            parent: interaction.channel.parent,
            permissionOverwrites: [
                { id: everyoneRole.id, deny: [PermissionFlagsBits.ViewChannel] },
                { id: interaction.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
                { id: client.user.id, allow: [PermissionFlagsBits.ViewChannel, PermissionFlagsBits.SendMessages] },
            ]
        });

        if (supportRole) {
            await channel.permissionOverwrites.create(supportRole, {
                ViewChannel: true,
                SendMessages: true,
            });
        }

        const embed = new EmbedBuilder()
            .setColor(0x5865F2)
            .setTitle('Nouveau ticket')
            .setDescription(`Bienvenue ${interaction.user}. Décrivez votre demande, le staff vous répondra dès que possible.`)
            .setFooter({ text: 'Shop Tickets' })
            .setTimestamp();

        const row = new ActionRowBuilder()
            .addComponents(
                new ButtonBuilder()
                    .setCustomId('close_ticket')
                    .setLabel('Fermer')
                    .setStyle(ButtonStyle.Danger)
                    .setEmoji('🔒'),
                new ButtonBuilder()
                    .setCustomId('claim_ticket')
                    .setLabel('Claim')
                    .setStyle(ButtonStyle.Secondary)
                    .setEmoji('🙋')
            );

        await channel.send({ content: `${interaction.user} — ${supportRole || ''}`, embeds: [embed], components: [row] });
        await interaction.reply({ content: `Ticket créé: ${channel}`, ephemeral: true });
    }
};
