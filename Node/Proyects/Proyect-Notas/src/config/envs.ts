import 'dotenv/config';
import { get } from 'env-var';


export const envs = {
    PORT: get('PORT').required().asPortNumber(),
    PUBLIC_PATH: get('PUBLIC_PATH').required().asString(),
    
    // parte para la base de datos
    POSTGRES_URL: get('POSTGRES_URL').required().asString(),
    
    // parte para el Email
    JWT_SEED: get('JWT_SEED').required().asString(),
    WEBSERVICE_URL: get('WEBSERVICE_URL').required().asString(),
    MAILER_SERVICE: get('MAILER_SERVICE').required().asString(),
    MAILER_EMAIL: get('MAILER_EMAIL').required().asString(),
    MAILER_SECRET_KEY: get('MAILER_SECRET_KEY').required().asString(),
    SEND_EMAIL: get('SEND_EMAIL').required().asBool(),
}