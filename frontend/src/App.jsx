import { useState, useEffect } from 'react';
import Input from './Components/Input.jsx';
import Results from './Components/Results/Results.jsx';

function App() {
  const [provincias, setProvincias] = useState([]);
  const [provincia, setProvincia] = useState('Málaga');
  const [consumo, setConsumo] = useState('');
  const [superficie, setSuperficie] = useState('');
  const [precioLuz, setPrecioLuz] = useState('');
  const [resultado, setResultado] = useState(null);

  const calcular = async (e) => {
    e.preventDefault();
    if (!provincia || !consumo || !superficie || !precioLuz) {
      alert('Por favor, completa todos los campos antes de calcular.');
      return;
    }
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
        <div className="campo">
          <label htmlFor="provincia">Provincia</label>
          <select id="provincia" value={provincia} onChange={(e) => setProvincia(e.target.value)}>
            {provincias.map((p) => (
              <option key={p}>{p}</option>
            ))}
          </select>
        </div>

        <Input id="consumo" label="Consumo anual (kWh)" value={consumo} onChange={(e) => setConsumo(e.target.value)} />

        <Input id="superficie" label="Superficie del tejado (m2)" value={superficie} onChange={(e) => setSuperficie(e.target.value)} />

        <Input id="precioLuz" label="Precio de la luz (€/kWh)" value={precioLuz} onChange={(e) => setPrecioLuz(e.target.value)} />

        <button type="submit">Calcular</button>
      </form>

      <Results data={resultado} />
    </div>
  );
}

export default App;
