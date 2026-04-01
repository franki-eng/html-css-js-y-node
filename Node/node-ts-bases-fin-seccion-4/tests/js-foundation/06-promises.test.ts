import { getPokemonById } from "../../src/js-foundation/06-promises";

describe('js-foundation/06-promises', ()=> {
    test('getPokemonById should return a pokemon', async ()=> {
        const pokemonID = 1;
        const pokemon = await getPokemonById(pokemonID);

        expect(pokemon).toBe('bulbasaur');
    });

    test('should a return a error', async ()=> {
        const pokemonId = 1000000000000;
        try{
            await getPokemonById(pokemonId);
            // esto es igual a decir que esperamos que true sea false, lo cual es imposible y estaria terminando todo la funcion para evitar que siga el flujo de codigo
        }
        catch(error){
            expect(error).toBe(`Pokemon not found with ${pokemonId}`);
        }
    })
});