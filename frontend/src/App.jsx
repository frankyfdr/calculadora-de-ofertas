import { useState, useEffect } from 'react';

function App() {
  const [provincias, setProvincias] = useState([]);
  const [provincia, setProvincia] = useState('Málaga');
  const [consumo, setConsumo] = useState('');
  const [superficie, setSuperficie] = useState('');
  const [precioLuz, setPrecioLuz] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = async (e) => {
    e.preventDefault();
    const res = await fetch('http://localhost:3001/api/oferta', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ provincia, consumo, superficie, precioLuz }),
    });
    const data = await res.json();
    setResultado(data);
  };

  useEffect(() => {
    const fetchProvincias = async () => {
      const res = await fetch('http://localhost:3001/api/provincias');
      const data = await res.json();
      setProvincias(data);
    };
    fetchProvincias();
  }, []);

  return (
    <div className="contenedor">
      <h1>Calculadora de ofertas</h1>

      <form onSubmit={calcular}>
        <label>Provincia</label>
        <select value={provincia} onChange={(e) => setProvincia(e.target.value)}>
          {provincias.map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>

        <label>Consumo anual (kWh)</label>
        <input value={consumo} onChange={(e) => setConsumo(e.target.value)} />

        <label>Superficie del tejado (m2)</label>
        <input value={superficie} onChange={(e) => setSuperficie(e.target.value)} />

        <label>Precio de la luz (€/kWh)</label>
        <input value={precioLuz} onChange={(e) => setPrecioLuz(e.target.value)} />

        <button type="submit">Calcular</button>
      </form>

      {resultado && (
        <div className="resultado">
          <h2>Resultado</h2>
          <p>Paneles: {resultado.paneles}</p>
          <p>Potencia: {resultado.kwp} kWp</p>
          <p>Producción anual: {resultado.produccionAnual} kWh</p>
          <p>Autoconsumo: {resultado.autoconsumo} kWh</p>
          <p>Excedentes: {resultado.excedentes} kWh</p>
          <p>Cobertura: {resultado.cobertura} %</p>
          <p>Precio: {resultado.precio} €</p>
          <p>Ahorro anual: {resultado.ahorroAnual} €</p>
          <p>Retorno: {resultado.retorno} años</p>

          <h3>Por meses</h3>
          <table>
            <thead>
              <tr>
                <th>Mes</th>
                <th>Producción</th>
                <th>Consumo</th>
              </tr>
            </thead>
            <tbody>
              {resultado.meses.map((m) => (
                <tr key={m.mes}>
                  <td>{m.mes}</td>
                  <td>{m.produccion}</td>
                  <td>{m.consumo}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default App;
