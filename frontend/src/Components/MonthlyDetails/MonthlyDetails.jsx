import './MonthlyDetails.css';

const MONTH_NAMES = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];

const numberFormatter = new Intl.NumberFormat('es-ES', {
  maximumFractionDigits: 2,
});

function formatMonth(month) {
  const index = Number(month) - 1;
  return MONTH_NAMES[index] || month;
}

function MonthlyDetails({ months = [] }) {
  if (!months.length) return null;

  return (
    <details className="monthly-details">
      <summary>Ver cifras por mes</summary>
      <div className="monthly-details-table-wrap">
        <table className="monthly-details-table">
          <thead>
            <tr>
              <th scope="col">Mes</th>
              <th scope="col">Producción (kWh)</th>
              <th scope="col">Consumo (kWh)</th>
              <th scope="col">Valor fatura (€)</th>
            </tr>
          </thead>
          <tbody>
            {months.map((month) => (
              <tr key={month.mes}>
                <th scope="row">{formatMonth(month.mes)}</th>
                <td>{numberFormatter.format(Number(month.produccion) || 0)}</td>
                <td>{numberFormatter.format(Number(month.consumo) || 0)}</td>
                <td>{numberFormatter.format(Number(month.valorFatura) || 0)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

export default MonthlyDetails;
