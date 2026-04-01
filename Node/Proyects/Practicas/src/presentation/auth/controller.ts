import { Request, Response } from "express";
import { RegisterUserDto, LoginUserDto, CustomError } from "../../domain";
import { AuthService } from "../services/auth.service";


export class AuthController {

    constructor(
        public readonly autService: AuthService,

    ){}

    private handleError= (error: unknown, res: Response)=> {
        if(error instanceof CustomError){
            return res.status(error.statusCode).json({error: error.message})
        }
        console.log(`${error}`);
        return res.status(500).json({error: 'Internal server error'});
    }

    registerUser  = (req: Request, res: Response):any => {
        const [ error, regisgerDto ] = RegisterUserDto.create(req.body);
        if(error) return res.status(400).json({error});


        this.autService.registerUser(regisgerDto!)
            .then( user => res.json(user))
            .catch(error => this.handleError(error, res))
    }

    loginUser = (req: Request, res: Response):any => {
        const [ error, loginUserDto ] = LoginUserDto.loginUser(req.body); 
        if(error) return res.status(400).json({error});

        this.autService.loginUser(loginUserDto!)
            .then( user => res.json(user) )
            .catch(error => this.handleError(error, res))
        
    }

    validateEmail = (req: Request, res: Response) => {
        const {token} = req.params;
        this.autService.validateEmail(token)
            .then( user => res.json('Email was validated properly') )
            .catch(error => this.handleError(error, res))
    }

}