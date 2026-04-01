import { bcryptAdapter, envs, JwtAdapter, Uuid } from "../../../config";
import { prisma } from "../../../data/postgres";
import { AuthDatasource, OptionsAuthDatasource } from "../../../domain/datasource/auth/auth.datasource";
import { EmailDatasource } from "../../../domain/datasource/email/email.datasource";
import { RegisterUserDto, LoginUserDto } from "../../../domain/dtos";
import { UserEntity } from '../../../domain/entities/user.entity';
import { CustomError } from "../../../domain/errors/custom.error";


export class AuthDatasourceImpl implements AuthDatasource {
    
    constructor(
        private readonly emailDatasource: EmailDatasource
    ){}


    async registerUser(registerUserDto: RegisterUserDto): Promise<OptionsAuthDatasource> {
        
        const userExist = await prisma.user.findUnique({
            where: {
                email: registerUserDto.email
            }
        });

        if( userExist ) throw CustomError.badRequest('User name already exist');

        const passwordHashed = bcryptAdapter.hash(registerUserDto.password);
        
        try {
            
            const newUser = await prisma.user.create({
                data: {
                    email: registerUserDto.email,
                    password: passwordHashed,
                    name: registerUserDto.name,
                    userName: registerUserDto.userName,
                    id: Uuid.v4()
                }
            });

            this.sendEmailValidation(newUser.email);

            const token = await JwtAdapter.generateToken({id: newUser.id });

            if(!token) throw CustomError.internalServer('Error generating token');

            const { password, ...userEntity } = UserEntity.fromObject(newUser);
            
            return { userEntity, token } as OptionsAuthDatasource;

        } catch (error) {
            throw CustomError.internalServer(`${error}`);   
        }
    }
    async loginUser(loginUserDto: LoginUserDto): Promise<OptionsAuthDatasource> {
        
        const findUser = await prisma.user.findUnique({
            where: {
                email: loginUserDto.email,
            }
        });

        if(!findUser) throw CustomError.badRequest('User no exist')
        if( !bcryptAdapter.compare(loginUserDto.password, findUser.password)) throw CustomError.badRequest('Password invalid');

        if( !findUser.emailValidated ) throw CustomError.badRequest('Email should be validated')

        const { password, ...userEntity } = UserEntity.fromObject(findUser);

        const token = await JwtAdapter.generateToken({id: userEntity.id, email: userEntity.email});
        if(!token) throw CustomError.internalServer('Error generating token');

        return { userEntity, token } as OptionsAuthDatasource;

    }

    async sendEmailValidation( email: string): Promise<boolean> {
        
        const token = await JwtAdapter.generateToken({ email }, '1d');
        if(!token) throw CustomError.internalServer('Error generating token');

        const link = `${envs.WEBSERVICE_URL}/auth/validate-email/${token}`;

        const html = `
            <h1>Validate your email</h1>
            <p>Click on the following link to validate your email</p>
            <a href="${ link }">Validate your email: ${ email }</a>
        `
        const options = {
            to: email,
            subject: 'Validate your email',
            htmlBody: html
        }

        const isSent = await this.emailDatasource.sendEmail(options);
        if(!isSent) throw CustomError.internalServer('Error sending email');
        
        return true;
    }

    async validateEmail(token: string):Promise<void> {
        
        const payload = await JwtAdapter.validateToken(token);
        if(!payload) throw CustomError.badRequest('Invalid token');

        const {email} = payload as {email: string};
        if(!email) throw CustomError.badRequest('Email not in token');

        const user = await prisma.user.findUnique({
            where: {
                email: email
            }
        });
        
        if(!user) throw CustomError.badRequest('Email not exist');
        await prisma.user.update({
            where: {
                email: email
            },
            data: {
                emailValidated: true
            }
        });

    }

}