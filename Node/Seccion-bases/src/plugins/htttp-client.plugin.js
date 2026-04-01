const axios = require('axios');
// el uso de axios es mucho mas facil que el fetch
// este es un patron adaptador

// con axios 

const httpClientPlugin = {
    get: async (url) => {
        const {data} =  await axios.get(url);
        return data;
        /* const data = await resp.json(); */
    },
    post: async(url, body)=>{},
    put: async(url, body)=>{},
    delete: async(url)=>{},
};



// con fetch
// const httpClientPlugin = {
//     get: async (url) => {
//         const resp = await fetch(url);
//         return await resp.json();
        
//         /* const data = await resp.json(); */
//     },
//     post: async(url, body)=>{},
//     put: async(url, body)=>{},
//     delete: async(url)=>{},
// };

module.exports = {
    http: httpClientPlugin,
}