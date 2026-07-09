const { ActivityType } = require('discord.js');

module.exports = {
    name: 'ready',
    once: true,
    execute(client) {
        console.log(`${client.user.tag} is online.`);
        client.user.setActivity('/help | Shop', { type: ActivityType.Playing });
    }
};
