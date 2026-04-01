import { Response, Request } from "express";
import { CustomError } from "../../domain/errors/custom.error";
import { RegisterUserDto } from "../../domain/dtos/user-dtos/register-user.dto";
import { LoginUserDto } from "../../domain/dtos";
import { AuthRepository } from "../../domain/repositories/auth/auth.repository";
import { Register } from "../../application/uses-cases/user/register-user.usecase";
import { Login } from "../../application/uses-cases/user/login-user.usecase";
import { Validate } from "../../application";



export class AuthController {
 
    constructor(
        private readonly authReposity: AuthRepository,
    ){}

    private handleError= (res: Response, error: unknown)=> {
        if(error instanceof CustomError){
            return res.status(error.statusCode).json({error: error.message})
        }
        console.log(`${error}`);
        return res.status(500).json({error: 'Internal server error'});
    }

    public registerUser = async (req: Request, res: Response):Promise<any> => {
        const [ error, registerUserDto ] = RegisterUserDto.create(req.body);
        if( error ) return  res.status(400).json({error});

        new Register(this.authReposity).execute(registerUserDto!)
        .then( user => res.json(user))
        .catch( error => this.handleError(res, error));
    }

    public loginUser = async (req: Request, res: Response):Promise<any> => {
        const [ error, loginUserDto ] = LoginUserDto.loginUser(req.body);
        if( error ) return  res.status(400).json({error});

        new Login(this.authReposity).execute(loginUserDto!)
        .then( user => res.json(user))
        .catch( error => this.handleError(res, error));
    }

    public validateEmail = async (req: Request, res: Response) => {
        const { token } = req.params;

        new Validate(this.authReposity).execute(token!)
        .then( user => res.json('Email aws a validated properly'))
        .catch( error => this.handleError(res, error));

    }

}