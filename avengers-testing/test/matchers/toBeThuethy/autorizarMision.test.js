const {autorizarMision} = require('../../../src /matchers/toBeTruthy/autorizarMision');
describe('Autorización de misiones de los Vengadores', () => {
    test('Autorización con energía, control emocional y sin lesiones', () => {
        const resultado = autorizarMision(80, 90, false);
        expect(resultado).toBeTruthy();
    });

    test('Autorización con energía insuficiente', () => {
        const resultado = autorizarMision(40, 90, false);
        expect(resultado).toBeFalsy();
    });

    test('Autorización con control emocional insuficiente', () => {
        const resultado = autorizarMision(80, 60, false);
        expect(resultado).toBeFalsy();
    });

    test('Autorización con lesiones', () => {
        const resultado = autorizarMision(80, 90, true);
        expect(resultado).toBeFalsy();
    });
}); 