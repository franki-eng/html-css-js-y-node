import { RegisterUserDto } from "../../../domain/dtos";
import { AuthRepository } from "../../../domain/repositories/auth/auth.repository";

export interface ValidateEmailUser {
    execute( token: string): Promise<void>
}


export class Validate implements ValidateEmailUser {
    
    constructor(
        private readonly repository: AuthRepository
    ){}
    
    async execute(token: string): Promise<void> {
        this.repository.validateEmail(token);
    }

}