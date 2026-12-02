const{calcularAutonomiaVuelo} = require('../../../src /matchers/toBe/calcularAutonomiavuelo');
describe('Autonomia de vuelos de Iron Man', () => {
    test('calcular los minutos de autonomía', () => {
        const resultado = calcularAutonomiaVuelo(10, 100);
        expect(resultado).toBe(8);
    });
    test('calcular los minutos de vuelos con reserva', () => {
        expect(() => calcularAutonomiaVuelo(-10, 100)).toThrow("El consumo y la capacidad de la batería deben ser mayores que cero.");
    });
    test('calcular los minutos de autonomía de vuelos con reserva insufficiente', () => {
        expect(() => calcularAutonomiaVuelo(10, -100)).toThrow("El consumo y la capacidad de la batería deben ser mayores que cero.");
    });
});
