import { getUserById } from "../../src/js-foundation/03-callbacks";


// para que entiendas, done se usa para hacer tests a funciones asincronas o operaciones asincronas, ya que al llamar a done, le estamos diciendo que ya la operacion debe de terminar, ya que sin este, se estarian dejando de lado las operaciones asincronas
describe('js-foundation/03-callbacks', () => {
    // esta prueba es cuando un usuario no existe
    test('getUserById should return an error if user does not exist', (done)=> {
        const id = 20;
        
        getUserById(id, (err, user) => {
            expect(err).toBe(`User not found with id ${id}`);
            expect(user).toBeUndefined();

            done();
        })
        // toBe(`User not found with id ${id}`)
        
    });

    // esta prueba es cuando un usuario si existe

    test('getUserById should return a user with your id and name', (done)=>{
        const id = 1;
        getUserById(id, (err, user) => {
            expect(err).toBeUndefined();
            // el toEqual, se usa para poder comprar o igualar cuando es un objeto
            expect(user).toEqual({
                id: 1,
                name: 'Jhon Doe',
              })
            done();
        });
    });
});