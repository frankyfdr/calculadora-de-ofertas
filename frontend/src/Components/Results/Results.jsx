import { useRef, useState } from 'react';
import './Results.css';
import MonthlyChart from '../MonthlyChart/MonthlyChart.jsx';
import EnergyBreakdown from '../EnergyBreakdown/EnergyBreakdown.jsx';
import MonthlyDetails from '../MonthlyDetails/MonthlyDetails.jsx';

const numberFormatter = new Intl.NumberFormat('es-ES', {
  maximumFractionDigits: 2,
  minimumFractionDigits: 0,
});

function formatNumber(value) {
  return numberFormatter.format(Number(value));
}

function ResultItem({ label, value, unit }) {
  return (
    <div className="result-item">
      <span className="result-label">{label}</span>
      <strong className="result-value">
        {value}
        {unit && <span className="result-unit">{unit}</span>}
      </strong>
    </div>
  );
}

function Results({ data }) {
  const resultsRef = useRef(null);
  const [generatingPdf, setGeneratingPdf] = useState(false);
  const [pdfError, setPdfError] = useState('');

  if (!data) return null;

  const downloadPdf = async () => {
    setGeneratingPdf(true);
    setPdfError('');

    try {
      const { default: html2pdf } = await import('html2pdf.js');
      await html2pdf()
        .set({
          margin: 10,
          filename: 'resultado-calculadora-ofertas.pdf',
          image: { type: 'jpeg', quality: 0.98 },
          html2canvas: {
            scale: 2,
            onclone: (clonedDocument) => {
              clonedDocument.querySelectorAll('.monthly-details').forEach((details) => {
                details.open = true;
              });
            },
          },
          jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
          pagebreak: { mode: ['css', 'legacy'] },
        })
        .from(resultsRef.current)
        .save();
    } catch (error) {
      console.error('No se ha podido generar el PDF.', error);
      setPdfError('No se ha podido generar el PDF. Inténtalo de nuevo.');
    } finally {
      setGeneratingPdf(false);
    }
  };

  return (
    <div className="results-container">
      <section className="results-card" aria-live="polite" ref={resultsRef}>
        <header className="results-header">
          <h4>Valor estimado</h4>
          <span>Ahorrarías al año </span>
          <h2>
            <strong>{formatNumber(data.ahorroAnual)} €</strong>
          </h2>
          <span>Resultado estimado</span>
        </header>

        <div className="results-grid">
          <ResultItem label="Paneles" value={formatNumber(data.paneles)} />
          <ResultItem label="Potencia" value={formatNumber(data.kwp)} unit=" kWp" />
          <ResultItem label="Producción anual" value={formatNumber(data.produccionAnual)} unit=" kWh" />
          <ResultItem label="Autoconsumo" value={formatNumber(data.autoconsumo)} unit=" kWh" />
          <ResultItem label="Excedentes" value={formatNumber(data.excedentes)} unit=" kWh" />
          <ResultItem label="Cobertura" value={formatNumber(data.cobertura)} unit=" %" />
          <ResultItem label="Precio (iva incluido)" value={formatNumber(data.precioConIva)} unit=" €" />
          <ResultItem label="Ahorro anual" value={formatNumber(data.ahorroAnual)} unit=" €" />
          <ResultItem label="Retorno" value={formatNumber(data.retorno)} unit=" años" />
        </div>

        <EnergyBreakdown autoconsumo={data.autoconsumo} excedentes={data.excedentes} />
        <MonthlyChart months={data.meses} />
        <MonthlyDetails months={data.meses} />
      </section>
      <div className="results-actions">
        <button type="button" onClick={downloadPdf} disabled={generatingPdf}>
          {generatingPdf ? 'Generando PDF…' : 'Descargar en PDF'}
        </button>
      </div>
      {pdfError && (
        <p className="pdf-error" role="alert">
          {pdfError}
        </p>
      )}
    </div>
  );
}

export default Results;
