import { envs } from "../../config";



export class DiscordSerivce {

    private readonly discordWebhookUrl = envs.DISCORD_WEBHOOK_URL;

    constructor() {}

    async notify (message: string) {

        const body = {
            content: message,
            embeds: [
                {
                    image: { url: 'https://www.educaciontrespuntocero.com/wp-content/uploads/2019/06/homer.gif' }
                }
            ]
        }

        const resp = await fetch( this.discordWebhookUrl, {
            method: 'POST',
            headers: {'Content-type': 'application/json'},
            body: JSON.stringify(body),
        });

        if ( !resp.ok ){
            console.log('Error sending message to discord');
            return false
        }

        return true;

    }

}