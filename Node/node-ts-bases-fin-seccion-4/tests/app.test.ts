


describe('Test in the App File',  () => {
    test('should be true', () => {
        // 1. Arange   arreglo
        const number1 = 10;
        const number2 = 20;
        // 2. Act  actuar
        const result = number1 + number2;
        // 3. Assert  afirmar
        expect(result).toBe(30)
    });
});