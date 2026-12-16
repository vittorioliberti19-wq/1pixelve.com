function finDelAcuerdo(inicio, meses) {
  if (!inicio || !Number.isInteger(meses) || meses < 1) return "";
  const [anio, mes, dia] = inicio.split("-").map(Number);
  const ultimo = new Date(Date.UTC(anio, mes + meses, 0)).getUTCDate();
  return new Date(Date.UTC(anio, mes - 1 + meses, Math.min(dia, ultimo) - 1))
    .toISOString().slice(0, 10);
}
