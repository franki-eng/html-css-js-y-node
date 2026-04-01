import { httpClientPlugin } from "../../src/plugins/http-client.plugin";

describe('plugins/http-client.plugin', ()=>{
    test('httpClientPlugin should a return a string', async ()=> {
        const data = await httpClientPlugin.get('https://jsonplaceholder.typicode.com/todos/1');
        
        expect(data).toEqual({
            userId: 1,
            id: 1,
            title: "delectus aut autem",
            completed: expect.any(Boolean)
        });
    });

    test('httpClientPlugin should have POST, PUT and Delete methods', async ()=> {
        for(let methods in httpClientPlugin){
            if(methods !== 'get'){
                try{
                    // los [methods], se usan para poder acceder dinamicamente a un objeto
                    // se usa any, para que ts, no detecte errores
                    await (httpClientPlugin as any)[methods]('https://jsonplaceholder.typicode.com/todos/1');
                }
                catch(error){
                    expect((error as Error).message).toBe('This method is not implemented');
                }
            }
        }
    });
});