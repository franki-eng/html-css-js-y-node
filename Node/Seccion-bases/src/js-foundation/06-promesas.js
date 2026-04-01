const { http } = require('../plugins/index')

const getPokemonById = async( id ) => {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;

    const pokemon = await http.get(url);
    return pokemon.name

   /*  const resp = await fetch(url);
    const pokemon = await resp.json();

    return pokemon.name; */
    // return fetch(url)
    //     .then( response => response.json())
    //     /* .then(() => {throw new Error('Pokemon no encontrado');}) */
    //     .then( data => data.name);

}

module.exports = getPokemonById;