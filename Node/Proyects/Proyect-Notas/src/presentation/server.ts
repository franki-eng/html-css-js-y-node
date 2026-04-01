import express, { Router } from 'express';
// import cors from 'cors';
import path from 'path';


interface Options {
    port: number;
    routes: Router;
    public_path?: string;
}

export class Server {
    public readonly app = express();
    private serverListner?: any;
    private readonly port: number;
    private readonly publicPath: string;
    private readonly routes: Router;

    constructor(options: Options) {
        const { port, public_path = 'public', routes } = options;
        this.port = port;
        this.publicPath = public_path;
        this.routes = routes;
    }

    async start() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));

        //* Public Folder
        this.app.use( express.static( this.publicPath ) );
        
        //* Routes
        this.app.use( this.routes );

        this.app.get('*', (req, res) => {
            const indexPath = path.join( __dirname + `../../../${ this.publicPath }/index.html` );
            res.sendFile(indexPath);
          });

        this.serverListner = this.app.listen(this.port, () => {
            console.log(`Server running on port ${ this.port }`);
        });
      
    }

    public close() {
        this.serverListner?.close();
    }

}