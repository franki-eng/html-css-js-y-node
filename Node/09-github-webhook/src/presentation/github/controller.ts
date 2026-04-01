import { Request, Response } from "express";
import { GitHubService } from "../services/github.service";
import { DiscordSerivce } from "../services/discord.service";


export class GithubController {

    constructor(
        private readonly githubService = new GitHubService(),
        private readonly discordService = new DiscordSerivce(),
    ){}

    webHookHandler = (req: Request, res: Response) => {

        const githubEnvent = req.header('x-github-event') ?? 'unknown'
        const payload = req.body;
        let message: string;

        switch( githubEnvent ) {
            case 'star':
                message = this.githubService.onStar(payload);
            break;

            case 'issues':
                message = this.githubService.onIssues(payload);
            break;

            default:
                message = `Unkdown event ${githubEnvent}`;
        }

        this.discordService.notify(message)
            .then( () => res.status(202).send('Accepted') )
            .catch( () => res.status(500).json({error: 'Internal server error'}) )

        
    }

}