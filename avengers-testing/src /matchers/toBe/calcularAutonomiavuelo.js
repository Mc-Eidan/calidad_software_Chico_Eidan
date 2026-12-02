function calcularAutonomiaVuelo(consumo, capacidadBateria) {
    if (consumo <= 0 || capacidadBateria <= 0) {
        throw new Error("El consumo y la capacidad de la batería deben ser mayores que cero.");
    }
    const energiaUtilizable = capacidadBateria * 0.8;
    return energiaUtilizable / consumo;
}

module.exports = {calcularAutonomiaVuelo};