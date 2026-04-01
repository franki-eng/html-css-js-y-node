import { OptionsAuthDatasource } from "../../../domain/datasource/auth/auth.datasource";
import { LoginUserDto } from "../../../domain/dtos";
import { AuthRepository } from "../../../domain/repositories/auth/auth.repository";

export interface LoginUser {
    execute( dto: LoginUserDto): Promise<OptionsAuthDatasource>
}



export class Login implements LoginUser{
    
    constructor(
        private readonly respository: AuthRepository,
    ) {}
    
    execute(dto: LoginUserDto): Promise<OptionsAuthDatasource> {
        return this.respository.loginUser(dto);
    }

}