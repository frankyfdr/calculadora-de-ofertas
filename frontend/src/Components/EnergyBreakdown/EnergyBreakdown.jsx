import './EnergyBreakdown.css';

const numberFormatter = new Intl.NumberFormat('es-ES', {
  maximumFractionDigits: 2,
});

function EnergyBreakdown({ autoconsumo = 0, excedentes = 0 }) {
  const autoconsumoValue = Number(autoconsumo) || 0;
  const excedentesValue = Number(excedentes) || 0;
  const total = autoconsumoValue + excedentesValue;
  const autoconsumoPercent = total > 0 ? (autoconsumoValue / total) * 100 : 0;
  const excedentesPercent = total > 0 ? (excedentesValue / total) * 100 : 0;

  return (
    <section className="energy-breakdown" aria-label="Distribución de la producción solar">
      <h3>Distribución de la producción solar</h3>
      <div
        className="energy-breakdown-bar"
        role="img"
        aria-label={`Autoconsumo ${numberFormatter.format(autoconsumoPercent)} %, excedentes ${numberFormatter.format(excedentesPercent)} %`}
      >
        <span
          className="energy-breakdown-segment autoconsumo"
          style={{ width: `${autoconsumoPercent}%` }}
        />
        <span
          className="energy-breakdown-segment excedentes"
          style={{ width: `${excedentesPercent}%` }}
        />
      </div>
      <div className="energy-breakdown-legend">
        <div>
          <span className="energy-breakdown-label">
            <i className="energy-breakdown-swatch autoconsumo" />
            Autoconsumo
          </span>
          <strong>{numberFormatter.format(autoconsumoValue)} kWh</strong>
          <small>{numberFormatter.format(autoconsumoPercent)} %</small>
        </div>
        <div>
          <span className="energy-breakdown-label">
            <i className="energy-breakdown-swatch excedentes" />
            Excedentes
          </span>
          <strong>{numberFormatter.format(excedentesValue)} kWh</strong>
          <small>{numberFormatter.format(excedentesPercent)} %</small>
        </div>
      </div>
    </section>
  );
}

export default EnergyBreakdown;
