
const {
    SlashCommandBuilder,
    ContainerBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    MessageFlags,
    PermissionFlagsBits,
    AllowedMentionsTypes
} = require('discord.js');

const ALLOWED_ROLE_IDS = [
    '1390720608714756220',
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName('welcome')
        .setDescription('Sends an introduction to the Vigils of Etrea'),

    async execute(interaction) {

        const isAdmin = interaction.member.permissions.has(
            PermissionFlagsBits.Administrator
        );

        const hasAllowedRole = interaction.member.roles.cache.some(role =>
            ALLOWED_ROLE_IDS.includes(role.id)
        );

        if (!isAdmin && !hasAllowedRole) {
            return interaction.reply({
                content: 'You do not have permission to use this command.',
                flags: MessageFlags.Ephemeral
            });
        }

        const container = new ContainerBuilder()
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent('# Welcome to __The Vigils of Etrea__')
            )

            .addSeparatorComponents(
                new SeparatorBuilder()
                    .setSpacing(SeparatorSpacingSize.Large)
            )

            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(
                        '## *Lore Slots*\nTo participate in the Vigils of Etrea, you must dedicate one of your Deepwoken slots to serve as a **Lore Slot**.\n\nYour Lore Slot must follow the correct requirements, including wearing the designated initiate uniform. You can find the uniform, alongside the required weapon, oath and attunement, in [this guide](https://discord.com/channels/1361352284990341190/1537494338261753876).'
                    )
            )

            .addSeparatorComponents(
                new SeparatorBuilder()
                    .setSpacing(SeparatorSpacingSize.Small)
            )

            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(
                        '## *WFTE*\nWFTE is an organisation led by <@833105161039249468>, consisting of multiple lore guilds, including Evanspear Legion and The Greathive.\n\nEvery season, WFTE hosts **Private Server Events** in which its affiliated factions compete against one another to earn points. At the end of each season, the three highest-ranking factions receive rewards, which can include custom titles, names and other in-game rewards.'
                    )
            )

            .addSeparatorComponents(
                new SeparatorBuilder()
                    .setSpacing(SeparatorSpacingSize.Small)
            )

            // Private Events
            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(
                        '## *Private Events*\nPrivate events are announced whenever they are scheduled. Once sign-ups open, members with correctly prepared Lore Slots can register to participate.\n\nEach event follows three main stages:\n\n**1. Sign-ups**\nMembers register by providing the required information, such as their Discord ID and Roblox ID.\n\n**2. Event Document**\nOnce registration is complete, an event document is released. This contains the event\'s lore, objectives and other important information.\n\n**3. Event Grade**\nEvery event is assigned one of three grades: **Low Grade, Medium Grade or High Grade**. The assigned grade determines which weapons participants are permitted to use. You can find the weapon requirements in [The Weapons of War](https://docs.google.com/spreadsheets/d/18jy9xhnVH3ma9fGAgghSXnSzH_EQxlD7uqnOGJ72C_k/edit?gid=228362603#gid=228362603).'
                    )
            )

            .addSeparatorComponents(
                new SeparatorBuilder()
                    .setSpacing(SeparatorSpacingSize.Large)
            )

            .addTextDisplayComponents(
                new TextDisplayBuilder()
                    .setContent(
                        '-# *If you have any questions, please do not hesitate to contact <@793490434184970270> or another member of staff.*'
                    )
            );

        await interaction.reply({
            components: [container],
            flags: MessageFlags.IsComponentsV2,
            allowedMentions: {
                parse: []
            }
        });
    }
};
