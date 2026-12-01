const {calcularEnergia} = require('../src /energia');
text('calcularEnergia', () => {
    const resultado = calcularEnergia(100, 5, 10);
    expect(resultado).toBe(50);
});