function generarReportesEscudo(danioInicial,porcentajeAbsorcion) {
    const danioAbsorbido = danioInicial * (porcentajeAbsorcion / 100);
    const danioFinal = danioInicial - danioAbsorbido;
    return {
        danioAbsorbido,
        danioFinal,
        porcentajeAbsorcion,
    };
}

module.exports = { generarReportesEscudo };