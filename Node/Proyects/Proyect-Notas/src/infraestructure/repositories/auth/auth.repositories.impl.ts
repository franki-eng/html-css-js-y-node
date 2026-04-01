import { AuthDatasource } from "../../../domain/datasource/auth/auth.datasource";
import { RegisterUserDto, LoginUserDto } from "../../../domain/dtos";
import { AuthRepository, OptionsAuthDatasource } from "../../../domain/repositories/auth/auth.repository";



export class AuthRepositoryImpl implements AuthRepository {
    
    constructor(
        private readonly datasource: AuthDatasource,
    ){}
    registerUser(registerUserDto: RegisterUserDto): Promise<OptionsAuthDatasource> {
        
        return this.datasource.registerUser(registerUserDto);

    }
    loginUser(loginUserDto: LoginUserDto): Promise<OptionsAuthDatasource> {
        
        return this.datasource.loginUser(loginUserDto);

    }
    sendEmailValidation(email: string): Promise<boolean> {
        
        return this.datasource.sendEmailValidation(email)

    }
    validateEmail(token: string): Promise<void> {
        
        return this.datasource.validateEmail(token);

    }

}