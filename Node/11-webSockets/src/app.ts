import { WebSocketServer, WebSocket } from 'ws';

const wss = new WebSocketServer({ port: 3000 });

wss.on('connection', function connection(ws) {
    
    console.log('Client connected');
    
    ws.on('error', console.error);

    ws.on('message', function message(data) {

        
        const payload = JSON.stringify({
            type: 'custom-message',
            payload: data.toString(),
        })

        // ws.send(JSON.stringify(payload));

        // estamos haciendo un mensaje brodcast, el cual se incluye si mismo
        // wss.clients.forEach( function each(client) {
        //     if(client.reafdyState === WebSocket.OPEN) {
        //         client.send(payload, { binary: false });
        //     }
        // });

        // Brodcast
        wss.clients.forEach( function each(client) {
            if( client !== ws && client.readyState === WebSocket.OPEN) {
                client.send(payload, { binary: false });
            }
        });
    });
    // ws.send('Hola desde el servidor');

    ws.on('close', () => {
        console.log('Client disconnect')
    });
});

console.log('http://localhost:3000');
 