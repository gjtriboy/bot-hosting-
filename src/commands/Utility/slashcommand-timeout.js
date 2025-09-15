const { ChatInputCommandInteraction, PermissionFlagsBits } = require("discord.js");
const DiscordBot = require("../../client/DiscordBot");
const ApplicationCommand = require("../../structure/ApplicationCommand");

module.exports = new ApplicationCommand({
    command: {
        name: "timeout",
        description: "Timeout (mute) a member for a set duration.",
        type: 1,
        options: [
            {
                name: "user",
                description: "The user to timeout",
                type: 6, // USER
                required: true
            },
            {
                name: "duration",
                description: "Timeout duration in minutes (max 40320 = 28 days)",
                type: 4, // INTEGER
                required: true
            },
            {
                name: "reason",
                description: "Reason for the timeout",
                type: 3, // STRING
                required: false
            }
        ]
    },
    options: {
        cooldown: 5000,
        permissions: [PermissionFlagsBits.ModerateMembers] // Require timeout (moderation) permission
    },

    /**
     * 
     * @param {DiscordBot} client 
     * @param {ChatInputCommandInteraction} interaction 
     */
    run: async (client, interaction) => {
        const target = interaction.options.getUser("user");
        const minutes = interaction.options.getInteger("duration");
        const reason = interaction.options.getString("reason") || "No reason provided";

        if (minutes < 1 || minutes > 40320) {
            return interaction.reply({
                content: "⚠️ Duration must be between **1 minute** and **28 days (40320 minutes)**.",
                ephemeral: true
            });
        }

        const member = await interaction.guild.members.fetch(target.id).catch(() => null);

        if (!member) {
            return interaction.reply({
                content: "⚠️ Could not find that user in this server.",
                ephemeral: true
            });
        }

        if (!member.moderatable) {
            return interaction.reply({
                content: "❌ I cannot timeout this user (they may have higher roles or permissions).",
                ephemeral: true
            });
        }

        try {
            const durationMs = minutes * 60 * 1000; // convert to milliseconds
            await member.timeout(durationMs, reason);

            await interaction.reply({
                content: `✅ Timed out **${target.tag}** for **${minutes} minutes** | Reason: ${reason}`
            });
        } catch (error) {
            console.error(error);
            await interaction.reply({
                content: "❌ Failed to timeout this user. Check my permissions and role position.",
                ephemeral: true
            });
        }
    }
}).toJSON();
