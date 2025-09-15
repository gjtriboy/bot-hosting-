const { ChatInputCommandInteraction, PermissionFlagsBits } = require("discord.js");
const DiscordBot = require("../../client/DiscordBot");
const ApplicationCommand = require("../../structure/ApplicationCommand");

module.exports = new ApplicationCommand({
    command: {
        name: "ban",
        description: "Ban a member from the server.",
        type: 1,
        options: [
            {
                name: "user",
                description: "The user to ban",
                type: 6, // USER
                required: true
            },
            {
                name: "reason",
                description: "Reason for the ban",
                type: 3, // STRING
                required: false
            }
        ]
    },
    options: {
        cooldown: 5000,
        permissions: [PermissionFlagsBits.BanMembers] // Require ban permission
    },

    /**
     * 
     * @param {DiscordBot} client 
     * @param {ChatInputCommandInteraction} interaction 
     */
    run: async (client, interaction) => {
        const target = interaction.options.getUser("user");
        const reason = interaction.options.getString("reason") || "No reason provided";

        const member = await interaction.guild.members.fetch(target.id).catch(() => null);

        if (!member) {
            return interaction.reply({
                content: "⚠️ Could not find that user in this server.",
                ephemeral: true
            });
        }

        if (!member.bannable) {
            return interaction.reply({
                content: "❌ I cannot ban this user (they may have higher roles or permissions).",
                ephemeral: true
            });
        }

        try {
            await member.ban({ reason });
            await interaction.reply({
                content: `✅ Banned **${target.tag}** | Reason: ${reason}`
            });
        } catch (error) {
            console.error(error);
            await interaction.reply({
                content: "❌ Failed to ban this user. Check my permissions and role position.",
                ephemeral: true
            });
        }
    }
}).toJSON();
