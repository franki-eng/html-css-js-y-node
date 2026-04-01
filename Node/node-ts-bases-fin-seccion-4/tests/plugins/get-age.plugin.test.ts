import { getAge } from "../../src/plugins";

describe('plugins/get-age.plugin.ts', ()=>{
    test('getAge() should return the age of a person', ()=> {
        const birthday = '2006-09-08';
        const age = getAge(birthday);

        expect(typeof age).toBe('number');
    });

    test('getAge should return a exactly current age', ()=> {
        // aca vamos a comprar que la funciones retorne el valor correcto
        const birthdate = '2006-09-08';
        const age = getAge(birthdate);

        const calcultedAge = new Date().getFullYear() - new Date(birthdate).getFullYear();
        expect(age).toBe(calcultedAge);
    });

    test('getAge should return 0 years', ()=>{
        // aca creamos un espia, el cual monitorea el uso, las llamadas de una function, aca estamos creando una referencia, no una copia, este vigila la funcion, de funcion Date y getFullYear, y usamos el mockResultValue, con esto estamos modificando el valor de retorno y lo cambiamos por 1995, lo que hace el espia es que justo antes de que retorno el verdadero valor de getFullYear, el espia modifica ello y hace que devuelva el valor que le dimos
        // en ascpectos generales el jest.spyOn recibe 2 argumentos, el (object, 'methodName'), el object, es el objecto de donde queremos sacas la funcion, no necesaria mente es un objeto, ews solo un decir, el methdo name es el metodo o funcion, debe de ser enviado como una cadena string
        const spy = jest.spyOn(Date.prototype, 'getFullYear').mockReturnValue(1995);

        const birthdaate = '1995-10-21';
        const age = getAge(birthdaate);

        expect(age).toBe(0);
        // el spy, es el espia, aca estamos haciendo que espere que llamamos a spy, osea al metodo getFullYear aya sido llamado
        expect(spy).toHaveBeenLastCalledWith();


    })
});