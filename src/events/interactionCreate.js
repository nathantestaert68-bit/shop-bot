const { Events } = require('discord.js');

module.exports = {
    name: Events.InteractionCreate,
    async execute(interaction, client) {
        if (interaction.isChatInputCommand()) {
            const command = client.commands.get(interaction.commandName);
            if (!command) return;

            try {
                await command.execute(interaction, client);
            } catch (error) {
                console.error(error);
                const reply = { content: 'Erreur lors de l\'exécution de la commande.', ephemeral: true };
                if (interaction.replied || interaction.deferred) {
                    await interaction.followUp(reply);
                } else {
                    await interaction.reply(reply);
                }
            }
            return;
        }

        if (interaction.isButton()) {
            const { MessageFlags } = require('discord.js');

            if (interaction.customId === 'create_ticket') {
                const ticketCmd = client.commands.get('ticket');
                if (ticketCmd) {
                    await ticketCmd.execute(interaction, client);
                }
            }

            if (interaction.customId === 'close_ticket') {
                const closeCmd = client.commands.get('close');
                if (closeCmd) {
                    await closeCmd.execute(interaction, client);
                }
            }

            if (interaction.customId === 'claim_ticket') {
                const claimCmd = client.commands.get('claim');
                if (claimCmd) {
                    await claimCmd.execute(interaction, client);
                }
            }
        }
    }
};
