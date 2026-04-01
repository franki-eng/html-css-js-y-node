

export class LoginUserDto {

    private constructor (
        public email: string,
        public password: string,
    ) {}

    static loginUser (object: { [key: string]: any}): [string?, LoginUserDto?] {

        const { email, password } = object;

        if ( !email ) return ['Missing Email'];
        if ( !password ) return ['Missing Password'];
        if ( password.length < 6 ) return ['Password too short'];

        return [undefined, new LoginUserDto(email, password)];
    }

}