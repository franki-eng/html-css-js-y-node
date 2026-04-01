import axios from 'axios';


export const httpClientPlugin = {

  get: async(url: string ) => {
    const { data } = await axios.get( url );
    return data;
    // esto es usando fetch
    // const resp = await fetch( url );
    // return await resp.json();     
  },

  post: async(url: string, body: any ) => {
    throw new Error('This method is not implemented');
  },
  put: async(url: string, body: any) => {
    throw new Error('This method is not implemented');
  },
  delete: async(url: string ) => {
    throw new Error('This method is not implemented');
  },

};


