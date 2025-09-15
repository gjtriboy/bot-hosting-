const { ChatInputCommandInteraction } = require("discord.js");
const DiscordBot = require("../../client/DiscordBot");
const ApplicationCommand = require("../../structure/ApplicationCommand");

module.exports = new ApplicationCommand({
    command: {
        name: "cookie",
        description: "Give someone a cookie 🍪",
        type: 1,
        options: [
            {
                name: "user",
                description: "The user to give a cookie to",
                type: 6, // USER
                required: true
            }
        ]
    },
    options: {
        cooldown: 3000
    },

    /**
     * 
     * @param {DiscordBot} client 
     * @param {ChatInputCommandInteraction} interaction 
     */
    run: async (client, interaction) => {
        const target = interaction.options.getUser("user");

        if (target.id === interaction.user.id) {
            return interaction.reply({
                content: "😅 You can’t give a cookie to yourself, but here’s one for you anyway 🍪",
                ephemeral: true
            });
        }

        await interaction.reply({
            content: `🍪 ${interaction.user} gave a cookie to ${target}!`
        });
    }
}).toJSON();
