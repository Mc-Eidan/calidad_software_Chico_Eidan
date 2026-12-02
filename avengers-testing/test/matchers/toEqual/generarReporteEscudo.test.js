const {generarReporteEscudo} = require('../../../src/matchers/toEqual/generarReporteEscudo');
describe('Generar reporte del escudo de Capitán América', () => {
    test('Generar reporte con datos válidos', () => {
        const resultado = generarReporteEscudo(100, 50, 75);
        expect(resultado).toEqual({
            resistencia: 100,
            durabilidad: 50,
            eficiencia: 75
        });
    });

    test('Generar reporte con datos inválidos', () => {
        expect(() => generarReporteEscudo(-100, 50, 75)).toThrow("Los valores de resistencia, durabilidad y eficiencia deben ser mayores que cero.");
    });
}); 