import { characters } from "../../src/js-foundation/02-destructuring"



describe('js-foundation/02-destructuring', ()=>{
    test('characterest should contains batman and superman', ()=> {
        expect(characters).toContain('Superman');
        expect(characters).toContain('Batman');
    });
    test('first character should be Flash and the second Superman', ()=> {
        // aca esta sacando los 2 primeros, osea esta destructurizando los 2 primeros elementos, del array characters, los cuales deberian de ser Flash y Superman
        const [flash, superman] = characters;
        expect(flash).toBe('Flash');
        expect(superman).toBe('Superman');
    });
});