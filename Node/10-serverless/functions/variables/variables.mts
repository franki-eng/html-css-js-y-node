

import type { Context } from "@netlify/functions"
import { config } from "dotenv";

config(); 


export default async (req: Request, context: Context) => {
  
  try {
    const myImportantVariable = process.env.MY_IMPORTANT_VARIABLE;

    console.log('Hola mundo desde los logs');

    if( !myImportantVariable ) {
      throw 'Missing MY_IMPORTANT_VARIABLE';
    }
  
    
    return new Response(JSON.stringify(myImportantVariable),{
      status:200,
      headers: {
        'Content-Type':'application/json'
      }
    })
  } catch (error) {
    return new Response(JSON.stringify({ error: error }), {
      status: 500,
      headers: {
        'Content-Type': 'application/json'
      }
    });
  }

}
