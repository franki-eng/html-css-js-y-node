/* esto es una forma de recorrer todas las apis que tenemos sin bloquer todo el codigo, osea se estara hacinedo de manera asincrona
esta muy claro el ejemplo y facil de entender */
const urls = [
    "https://rickandmortyapi.com/api/character",
    "https://rickandmortyapi.com/api/location",
    "https://rickandmortyapi.com/api/episode",
];

async function newFechtData() {
    try{
        for await (let url of urls){
            let response = await fetch(url);
            let data = await response.json();
            console.log(data);
        }
    }
    catch(error){
        console.log(error);
    }
}
newFechtData();