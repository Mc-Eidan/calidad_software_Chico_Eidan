const{calcualarEdad} = require('../src /edad');
test('calcualarEdad', () => {
    const resultado = calcualarEdad(1990, 2023);
    expect(resultado).toBe(37);
});