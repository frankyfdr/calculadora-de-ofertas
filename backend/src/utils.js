// Funciones de ayuda para los cálculos económicos

function calcularAhorro(autoconsumo, excedentes, precioLuz) {
  // Toda la energía producida se valora al precio de la luz
  return (autoconsumo + excedentes) * precioLuz;
}

function calcularRetorno(precioInstalacion, ahorroAnual) {
  return precioInstalacion / ahorroAnual;
}

function redondear(valor) {
  return Math.round(valor * 100) / 100;
}

module.exports = { calcularAhorro, calcularRetorno, redondear };
