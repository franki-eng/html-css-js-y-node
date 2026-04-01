"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getPokemonById = void 0;
// de esta forma podemos pasar todas importar variables o funciones y cambiarlas de nombre para trabajar en otro entorno y scope
const plugins_1 = require("../plugins");
// async( id: string|number ):Promise<string>, aca nos esta diciendo de que es una funcion asincrona, donde el id, indica que la función acepta un argumento id que puede ser un string o un number y con :Promise<string>, nos dice que la funcion devulve una promesa que cuando se resulve devuelve un string
const getPokemonById = (id) => __awaiter(void 0, void 0, void 0, function* () {
    const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
    try {
        const pokemon = yield plugins_1.httpClient.get(url);
        return pokemon.name;
    }
    catch (_a) {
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
});
exports.getPokemonById = getPokemonById;
