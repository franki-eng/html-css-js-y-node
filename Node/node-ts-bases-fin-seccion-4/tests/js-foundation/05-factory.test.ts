import { buildMakePerson } from "../../src/js-foundation/05-factory";


describe('js-foundation/05-factory', ()=> {
    const getUUID = ()=> '1234';
    const getAge = ()=> 18;
    
    // aca solo queremos ver que buildMakePerson, devuelva una funcion, no nos interesa que si esta mal el getAge o el geTUUID solo queremes que retorne una funcion
    test('buildMakePerson should return a function', ()=> {
        const makePerson = buildMakePerson({ getUUID, getAge});
        expect(typeof makePerson).toBe('function')
    });

    test('makePerson should return a person',()=> {
        const makePerson = buildMakePerson({ getUUID, getAge});
        const person = makePerson({name:'Frank', birthdate:'09/08/2006'})
        expect(person).toEqual({
            id: '1234',
            name: 'Frank',
            birthdate: '09/08/2006',
            age: 18
        })
    });
});