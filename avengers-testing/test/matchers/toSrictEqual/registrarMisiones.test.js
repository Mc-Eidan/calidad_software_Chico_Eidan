const {registrarMisiones} = require('../../../src /matchers/toStrictEqual/registrarMisiones');
describe('Registrar misiones de los Avengers', () => {
    test('Registrar misión con datos válidos', () => {
        const resultado = registrarMisiones('Salvar el mundo', 'Alta', 'Los Avengers deben salvar el mundo de una amenaza inminente.');
        expect(resultado).toStrictEqual({
            nombre: 'Salvar el mundo',
            dificultad: 'Alta',
            descripcion: 'Los Avengers deben salvar el mundo de una amenaza inminente.'
        });
    });

    test('Registrar misión con datos inválidos', () => {
        expect(() => registrarMisiones('', 'Alta', 'Los Avengers deben salvar el mundo de una amenaza inminente.')).toThrow("El nombre de la misión no puede estar vacío.");
    });
}); 