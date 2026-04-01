import { getUUID } from "../../src/plugins";

describe('plugins/get-id-plugins.ts',()=>{
    test('getUUID should return a UUID', ()=> {
        const uuid = getUUID();
        // el uuid, es de tipo string y tieen que tener 36 caracteres
        expect(typeof uuid).toBe('string');
        expect(uuid.length).toBe(36);
    });
});