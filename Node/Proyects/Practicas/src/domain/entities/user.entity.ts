import { CustomError } from "../errors/custom.error";


export class UserEntity {

    constructor(
        public name: string,
        public email: string,
        public password: string,
        public emailValidated: boolean,
        public id?: string,
    ) {}

    static fromObject (object: { [key: string]: any}){

        const {id, _id, name, email, password, emailValidated} = object;
        

        if(!_id && !id){
            throw CustomError.badRequest('Missing id');
        }

        if(!name) throw CustomError.badRequest('Missing name');
        if(!email) throw CustomError.badRequest('Missing email');
        if(emailValidated === undefined) throw CustomError.badRequest('Missing emailValidated');
        if(!password) throw CustomError.badRequest('Missing password');

        return new UserEntity(name, email, password, emailValidated, id || _id);
        
    }


}