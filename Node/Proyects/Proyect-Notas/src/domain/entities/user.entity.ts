import { CustomError } from "../errors/custom.error"


export class UserEntity {

    constructor(
        public name: string,
        public userName: string,
        public email: string,
        public emailValidated: boolean,
        public id?: string,
        public password?: string,
    ){}

    static fromObject( object: { [key: string]: any }) {

        const { id, _id, name, email, password, userName, emailValidated } = object

        console.log({id, _id});

        if(!_id && !id) {
            throw CustomError.badRequest('Missing id')
        }

        if(!name) throw CustomError.badRequest('Missing name');
        if(!userName) throw CustomError.badRequest('Missing name');
        if(!email) throw CustomError.badRequest('Missing email');
        if(emailValidated === undefined) throw CustomError.badRequest('Missing emailValidated');
        if(!password) throw CustomError.badRequest('Missing password');

        return new UserEntity(name, userName, email, emailValidated, id, password);

    }   

}