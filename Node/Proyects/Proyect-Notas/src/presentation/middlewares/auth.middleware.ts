import { NextFunction, Request, Response } from "express";
import { JwtAdapter } from "../../config/jwt.adapter";
import { prisma } from "../../data/postgres";


export class AuthMiddleware {
    
    static async validateToken(req: Request, res: Response, next: NextFunction):Promise<any> {

        const authorization = req.headers.authorization;

        if( !authorization ) return res.status(401).json({ error: 'Token is required' });

        if( !authorization?.startsWith('Bearer') ) return res.status(401).json({ error: 'Invalid token' });

        const token = authorization.split(' ')[1] || '';

        try {

            const payload = await JwtAdapter.validateToken<{ id: string }>(token);

            if( !payload ) return res.status(401).json({ error: 'Invalid token' });

            const user = await prisma.user.findUnique({
                where: {
                    id: payload.id,
                }
            })

            if( !user ) return res.status(401).json({ error: 'Invalid token - user' });

            if (!user.emailValidated) {
                return res.status(401).json({ error: 'Email not validated' });
            }
            
            req.body.user = user;
            next();
        } catch (error: Error | any) {
            console.error('Error in AuthMiddleware:', error);
            res.status(500).json({ error: 'Internal server error', details: error.message });
            
        }

    } 
}