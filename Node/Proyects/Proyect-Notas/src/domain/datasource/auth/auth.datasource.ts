import { RegisterUserDto, LoginUserDto } from "../../dtos";
import { UserEntity } from '../../entities/user.entity';

export interface OptionsAuthDatasource {
    userEntity: UserEntity,
    token: string
}


export abstract class AuthDatasource {

    abstract registerUser(registerUserDto: RegisterUserDto): Promise<OptionsAuthDatasource>

    abstract loginUser(loginUserDto: LoginUserDto): Promise<OptionsAuthDatasource>

    abstract sendEmailValidation(email: string): Promise<boolean>

    abstract validateEmail(token: string): Promise<void>

}