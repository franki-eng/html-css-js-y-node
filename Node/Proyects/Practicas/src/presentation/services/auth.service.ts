import { prisma } from "../../data/postgres";
import { CustomError, LoginUserDto, RegisterUserDto } from "../../domain";
import { EmailService } from "./email.service";
import { bcryptAdapter, envs } from "../../config";
import { JwtAdapter } from "../../config/jwt.adapter";
import { UserEntity } from "../../domain/entities/user.entity";



export class AuthService {

    constructor(
        private readonly emailService: EmailService,
    ){}

    public async registerUser (registerUserDto: RegisterUserDto) {

        const existUser = await prisma.user.findUnique({
            where: {
                email: registerUserDto.email
            }
        });
        if(existUser) throw CustomError.badRequest('User already exists');
        const passwordHashed = bcryptAdapter.hash(registerUserDto.password);
        try {
            const user =  await prisma.user.create({
                data: {
                    email: registerUserDto.email,
                    password: passwordHashed,
                    name: registerUserDto.name
                }
            })

            this.sendEmailValidationLink(user.email);

            const token = await JwtAdapter.generateToken({ id: user.id});
            if(!token) throw CustomError.internalServer('Error generating token');

            const { password, ...userEntity } = UserEntity.fromObject(user);

            return {
                user: userEntity,
                token: token,
            };
        } catch (error) {
            throw CustomError.internalServer(`${error}`);   
        }
    }

    public async loginUser (loginUserDto: LoginUserDto) {

        const user = await prisma.user.findUnique({
            where: {
                email: loginUserDto.email
            }
        });

        if(!user) throw CustomError.badRequest('User not found');
        if(!bcryptAdapter.compare(loginUserDto.password, user.password)) throw CustomError.badRequest('Invalid password');

        const { password, ...userEntity } = UserEntity.fromObject(user);

        const token = await JwtAdapter.generateToken({ id: user.id, email: user.email});
        if(!token) throw CustomError.internalServer('Error generating token');


        return {
            user: userEntity,
            token: token,
        };

    }

    private sendEmailValidationLink = async ( email: string ) => {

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

        const isSent = await this.emailService.sendEmail(options);
        if(!isSent) throw CustomError.internalServer('Error sending email');
        
        return true;
    }

    public validateEmail = async (token: string) => {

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