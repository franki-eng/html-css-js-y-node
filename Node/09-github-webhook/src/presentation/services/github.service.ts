import { GitHubIssuePayload, GitHubStarPayload } from "../../interfaces";


export class GitHubService {

    constructor() {}

    onStar (payload: GitHubStarPayload): string {

        const {starred_at, sender, repository, action } = payload;

        return `User ${sender.login}  ${action} star on  ${repository.full_name}`;

    }
    onIssues (payload: GitHubIssuePayload):string {

        const { action, issue } = payload;

        if( action === 'opened' ){
            const message = `An issue was opened with this title ${ issue.title }`;
            return message;
        }

        if( action === 'closed' ){
            const message = `An issue was closed by ${ issue.user.login }`;
            return message;
        }

        if( action === 'reopened' ){
            const message = `An issue was reopened by ${ issue.user.login }`;
            return message;
        }

        return `Unhandled action for the issue event ${ action }`;

    }

}