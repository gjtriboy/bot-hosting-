const { ChatInputCommandInteraction, PermissionFlagsBits } = require("discord.js");
const DiscordBot = require("../../client/DiscordBot");
const ApplicationCommand = require("../../structure/ApplicationCommand");

module.exports = new ApplicationCommand({
    command: {
        name: "untimeout",
        description: "Remove a user's timeout.",
        type: 1,
        options: [
            {
                name: "user",
                description: "The user to remove the timeout from",
                type: 6, // USER
                required: true
            }
        ]
    },
    options: {
        cooldown: 5000,
        permissions: [PermissionFlagsBits.ModerateMembers] // Needs Timeout perms
    },

    /**
     * 
     * @param {DiscordBot} client 
     * @param {ChatInputCommandInteraction} interaction 
     */
    run: async (client, interaction) => {
        const target = interaction.options.getUser("user");
        const member = await interaction.guild.members.fetch(target.id).catch(() => null);

        if (!member) {
            return interaction.reply({
                content: "⚠️ Could not find that user in this server.",
                ephemeral: true
            });
        }

        if (!member.isCommunicationDisabled()) {
            return interaction.reply({
                content: "❌ That user is not currently timed out.",
                ephemeral: true
            });
        }

        try {
            await member.timeout(null); // passing null removes the timeout
            await interaction.reply({
                content: `✅ Removed the timeout from **${target.tag}**.`
            });
        } catch (error) {
            console.error(error);
            await interaction.reply({
                content: "❌ Failed to remove the timeout. Check my permissions and role position.",
                ephemeral: true
            });
        }
    }
}).toJSON();
