import nodemailer, { Transporter } from 'nodemailer';

import { EmailDatasource, SendMailOptions } from "../../../domain/datasource/email/email.datasource";


export class EmailDatasourceImpl implements  EmailDatasource {
    
    private transporter: Transporter;

    constructor(
        mailerService: string,
        mailerEmail: string,
        senderEmailPassword: string,
        private readonly postToProvider: boolean,
    ){
        this.transporter = nodemailer.createTransport( {
            service: mailerService,
            auth: {
              user: mailerEmail,
              pass: senderEmailPassword,
            }
          });
    }

    async sendEmail(options: SendMailOptions): Promise<boolean> {
        
        const { to, subject, htmlBody, attachements = [] } = options;


        try {

            if(!this.postToProvider) return true;

            const sentInformation = await this.transporter.sendMail( {
                to: to,
                subject: subject,
                html: htmlBody,
                attachments: attachements,
            });

            // console.log( sentInformation );

            return true;
        } catch ( error ) {
            return false;
        }

    }

}