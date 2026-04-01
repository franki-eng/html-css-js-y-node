import { OptionsAuthDatasource } from "../../../domain/datasource/auth/auth.datasource";
import { RegisterUserDto } from "../../../domain/dtos";
import { AuthRepository } from "../../../domain/repositories/auth/auth.repository";

export interface RegisterUser {
    execute( dto: RegisterUserDto): Promise<OptionsAuthDatasource>
}


export class Register implements RegisterUser {
    
    constructor(
        private readonly respository: AuthRepository,
    ) {}

    execute(dto: RegisterUserDto): Promise<OptionsAuthDatasource> {
        
        return this.respository.registerUser(dto);

    }

}
