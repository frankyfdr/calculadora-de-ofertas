import './MonthlyChart.css';

const MONTH_NAMES = [
  'Ene',
  'Feb',
  'Mar',
  'Abr',
  'May',
  'Jun',
  'Jul',
  'Ago',
  'Sep',
  'Oct',
  'Nov',
  'Dic',
];

function MonthlyChart({ months = [] }) {
  if (!months.length) return null;

  const maximum = Math.max(
    1,
    ...months.flatMap((month) => [
      Number(month.produccion) || 0,
      Number(month.consumo) || 0,
    ]),
  );

  return (
    <section className="monthly-chart" aria-label="Producción y consumo mes a mes">
      <div className="monthly-chart-header">
        <h3>Producción y consumo mensual</h3>
        <div className="monthly-legend" aria-label="Leyenda">
          <span><i className="production-key" /> Producción</span>
          <span><i className="consumption-key" /> Consumo</span>
        </div>
      </div>

      <div className="chart-columns">
        {months.map((month) => {
          const production = Number(month.produccion) || 0;
          const consumption = Number(month.consumo) || 0;
          const monthIndex = Number(month.mes) - 1;

          return (
            <div className="chart-month" key={month.mes}>
              <div className="chart-bars">
                <div
                  className="chart-bar production"
                  style={{ height: `${(production / maximum) * 100}%` }}
                  title={`Producción: ${production.toLocaleString('es-ES')} kWh`}
                  aria-label={`Mes ${month.mes}, producción ${production} kWh`}
                />
                <div
                  className="chart-bar consumption"
                  style={{ height: `${(consumption / maximum) * 100}%` }}
                  title={`Consumo: ${consumption.toLocaleString('es-ES')} kWh`}
                  aria-label={`Mes ${month.mes}, consumo ${consumption} kWh`}
                />
              </div>
              <span className="chart-month-label">
                {MONTH_NAMES[monthIndex] || month.mes}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default MonthlyChart;
