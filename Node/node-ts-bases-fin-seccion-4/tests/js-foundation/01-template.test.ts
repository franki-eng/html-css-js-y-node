import { emailTemplate } from "../../src/js-foundation/01-template";

// el describe, es la descripcion, el test, es el nombre del test, el expect,es lo que se espera, el toContain, es que contega esto "pones lo que debe de contener"

describe('js-foundation/01-template.ts', () => {
    test('emailTemplate should contain a greeting', () => {
        expect( emailTemplate ).toContain('Hi, ')
    });
    test('emailTemplate Should contain {{name}} and {{orderID}} ', ()=> {
        expect(emailTemplate).toMatch(/{{name}}/);
        expect(emailTemplate).toMatch(/{{orderId}}/);
    })

})
