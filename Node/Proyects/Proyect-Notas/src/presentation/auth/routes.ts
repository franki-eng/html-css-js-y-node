import { Router } from "express";
import { AuthController } from "./controller";
import { AuthDatasourceImpl } from '../../infraestructure/datasource/auth/auth.datasource.impl';
import { EmailDatasourceImpl } from "../../infraestructure/datasource/email/email.datasource.impl";
import { envs } from "../../config";
import { AuthRepositoryImpl } from "../../infraestructure/repositories/auth/auth.repositories.impl";


export class AuthRoutes {

    static get routes(): Router {
        
        const router = Router();
        const emailDatasource = new EmailDatasourceImpl(
            envs.MAILER_SERVICE,
            envs.MAILER_EMAIL,
            envs.MAILER_SECRET_KEY,
            envs.SEND_EMAIL,
        );
        const datasource = new AuthDatasourceImpl(emailDatasource);
        const authRepository = new AuthRepositoryImpl(datasource);
            
        // );

        const controller = new AuthController(authRepository);

        router.post('/login', controller.loginUser);
        router.post('/register', controller.registerUser);
        router.get('/validate-email/:token', controller.validateEmail)

        return router;
    }

}