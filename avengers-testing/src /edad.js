function calcualarEdad(anioNacimiento, anioActual) {
    const edad = anioActual - anioNacimiento;
    return edad;
}

module.exports = { calcualarEdad };