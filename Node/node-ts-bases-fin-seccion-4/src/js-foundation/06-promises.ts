// de esta forma podemos pasar todas importar variables o funciones y cambiarlas de nombre para trabajar en otro entorno y scope
import { httpClient as http} from "../plugins";

// async( id: string|number ):Promise<string>, aca nos esta diciendo de que es una funcion asincrona, donde el id, indica que la función acepta un argumento id que puede ser un string o un number y con :Promise<string>, nos dice que la funcion devulve una promesa que cuando se resulve devuelve un string

export const getPokemonById = async( id: string|number ):Promise<string> => {
  const url = `https://pokeapi.co/api/v2/pokemon/${ id }`;

  try{
    const pokemon = await http.get( url );
    return pokemon.name;
  }
  catch{
    throw `Pokemon not found with ${id}`;
  }
// 
  // const resp = await fetch( url );
  // const pokemon = await resp.json();


  // throw new Error('Pokemon no existe');
  
  
  
  // return fetch( url )
  //   .then( ( resp ) => resp.json())
  //   // .then( () => { throw new Error('Pokemon no existe') })
  //   .then( ( pokemon ) => pokemon.name );

}


