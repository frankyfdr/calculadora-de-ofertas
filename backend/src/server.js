const express = require('express');
const cors = require('cors');
const datos = require('./data/datos.json');
const { calcularAhorro, calcularRetorno, redondear } = require('./utils');
const IVA = 0.21; // 21% IVA
const app = express();
app.use(cors());
app.use(express.json());

const PORT = 3001;

app.get('/api/provincias', (req, res) => {
  res.json(Object.keys(datos.hsp));
});

app.post('/api/oferta', (req, res) => {
  const provincia = req.body.provincia;
  const consumo = parseFloat(req.body.consumo);
  const superficie = parseFloat(req.body.superficie);
  const precioLuz = parseFloat(req.body.precioLuz);

  const hsp = datos.hsp[provincia];
  const panel = datos.panel;

  // Producción de 1 kWp en un año
  let produccionPorKwp = 0;
  for (let i = 0; i < hsp.length; i++) {
    produccionPorKwp += hsp[i] * 30 * datos.pr;
  }

  // Paneles necesarios para cubrir el consumo
  const kwpNecesarios = consumo / produccionPorKwp;
  let paneles = Math.round((kwpNecesarios * 1000) / panel.potencia_w);

  // Máximo de paneles que caben en el tejado
  const maxPaneles = Math.floor(superficie / panel.superficie_m2);
  if (paneles > maxPaneles) {
    paneles = maxPaneles;
  }

  const kwp = (paneles * panel.potencia_w) / 1000;

  const meses = [];
  let produccionTotal = 0;
  let autoconsumoTotal = 0;
  let excedentesTotal = 0;
  for (let i = 0; i < hsp.length; i++) {
    const produccion = kwp * hsp[i] * 30 * datos.pr;
    const consumoMes = consumo * datos.perfil_consumo[i];
    const autoconsumo = Math.min(produccion, consumoMes);
    const excedentes = produccion - autoconsumo;
    const valorFatura = (consumoMes - autoconsumo) * precioLuz;
    produccionTotal += produccion;
    autoconsumoTotal += autoconsumo;
    excedentesTotal += excedentes;
    meses.push({
      mes: i + 1,
      produccion: redondear(produccion),
      consumo: redondear(consumoMes),
      valorFatura: redondear(valorFatura),
    });
  }

  const precioInstalacion = kwp * datos.precio_eur_kwp;
  const ahorro = calcularAhorro(autoconsumoTotal, excedentesTotal, precioLuz);
  const retorno = calcularRetorno(precioInstalacion, ahorro);

  res.json({
    paneles,
    kwp,
    produccionAnual: redondear(produccionTotal),
    autoconsumo: redondear(autoconsumoTotal),
    excedentes: redondear(excedentesTotal),
    cobertura: redondear((autoconsumoTotal / consumo) * 100),
    precio: redondear(precioInstalacion),
    precioConIva: redondear(precioInstalacion * (1 + IVA)),
    ahorroAnual: redondear(ahorro),
    retorno: redondear(retorno),
    meses,
  });
});

app.listen(PORT, () => {
  console.log(`Servidor en http://localhost:${PORT}`);
});
