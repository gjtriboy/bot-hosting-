const { ChatInputCommandInteraction, PermissionFlagsBits } = require("discord.js");
const DiscordBot = require("../../client/DiscordBot");
const ApplicationCommand = require("../../structure/ApplicationCommand");

module.exports = new ApplicationCommand({
    command: {
        name: "unban",
        description: "Unban a user from the server.",
        type: 1,
        options: [
            {
                name: "userid",
                description: "The ID of the user to unban",
                type: 3, // STRING
                required: true
            },
            {
                name: "reason",
                description: "Reason for unbanning",
                type: 3, // STRING
                required: false
            }
        ]
    },
    options: {
        cooldown: 5000,
        permissions: [PermissionFlagsBits.BanMembers] // Needs Ban perms
    },

    /**
     * 
     * @param {DiscordBot} client 
     * @param {ChatInputCommandInteraction} interaction 
     */
    run: async (client, interaction) => {
        const userId = interaction.options.getString("userid");
        const reason = interaction.options.getString("reason") || "No reason provided";

        try {
            // Try to fetch ban to confirm they are banned
            const banInfo = await interaction.guild.bans.fetch(userId).catch(() => null);

            if (!banInfo) {
                return interaction.reply({
                    content: "❌ That user is not currently banned.",
                    ephemeral: true
                });
            }

            await interaction.guild.members.unban(userId, reason);

            await interaction.reply({
                content: `✅ Unbanned **${banInfo.user.tag}** | Reason: ${reason}`
            });
        } catch (error) {
            console.error(error);
            await interaction.reply({
                content: "❌ Failed to unban this user. Check the ID and my permissions.",
                ephemeral: true
            });
        }
    }
}).toJSON();
