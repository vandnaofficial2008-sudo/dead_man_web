const discordModel = require("../models/discord.model.js");

async function discordConnect(req,res)
{
    const userId = req.user._id.toString();
    const params = new URLSearchParams({
        client_id: process.env.DISCORD_CLIENT_ID,
        response_type: "code",
        redirect_uri: process.env.DISCORD_REDIRECT_URI,
        scope: "webhook.incoming",
        state: userId,
    });
    res.redirect("https://discord.com/oauth2/authorize?" + params.toString());
}

async function discordCallback(req, res)
{
    try{
        const { code, state: userId } = req.query;
        const response = await fetch("https://discord.com/api/oauth2/token", {
            method: "POST",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded",
            },
            body: new URLSearchParams({
                client_id: process.env.DISCORD_CLIENT_ID,
                client_secret: process.env.DISCORD_SECRET_KEY,
                grant_type: "authorization_code",
                code,
                redirect_uri: process.env.DISCORD_REDIRECT_URI,
            }),
        });

        const data = await response.json();
        if (!response.ok)
        {
            return res.status(400).json(data)
        }
        const savedDiscord = await discordModel.create({
            userId,
            webhookUrl: data.webhook.url,
            channelName: data.webhook.name,
            guildId: data.webhook.guild_id,
        });

        const frontendUrl = process.env.FRONTEND_URL || "http://localhost:5173";
        return res.redirect(
            `${frontendUrl}/task/create?discordConnected=true&channel=${encodeURIComponent(savedDiscord.channelName)}`
        );
    }
    catch(err)
    {
        console.log(err)
        return res.status(500).json({
            message : "Discord error 💀"
        })
    }
}

module.exports = {discordConnect, discordCallback}