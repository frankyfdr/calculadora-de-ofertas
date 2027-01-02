# Calculadora de ofertas

Calcula cuántos paneles necesita un cliente y cuánto se ahorrará.

#### Antes
<img width="387" height="615" alt="Screenshot 2027-01-02 at 12 23 25" src="https://github.com/user-attachments/assets/4918ea03-7cbb-461f-8f37-a7992d50fba8" />

#### Despues
<img width="658" height="863" alt="Screenshot 2027-01-02 at 12 20 05" src="https://github.com/user-attachments/assets/d34057c9-15f2-4e5d-a158-72966445ef1d" />
<img width="511" height="450" alt="Screenshot 2027-01-02 at 12 27 03" src="https://github.com/user-attachments/assets/a7647328-0f51-47f6-96e4-c95a8d1fe176" />

## Arrancar

Backend:

```
cd backend
npm install
npm start
npm dev (para desenvolvimento)
```

Frontend:

```
cd frontend
npm install
npm run dev
```

Abrir http://localhost:5173

## Tests

```
cd backend
npm test
```

### **Errores y correcciones**

1. **Precio de la luz:** `parseInt()` eliminaba los decimales del precio. Se ha cambiado para permitir valores decimales.
2. **Provincia:** El frontend mostraba Bizkaia cuando los datos correspondían a Bilbao. Se ha corregido obteniendo la provincia directamente de la API.
3. **Máximo de paneles:** El cálculo permitía instalar más paneles de los que cabían en el tejado. Se ha corregido la fórmula.
4. **Granada:** El valor aparecía como 78 en lugar de 7,8. Se ha corregido el dato.
5. **Validación de campos:** Se ha añadido validación para impedir campos vacíos y valores que no sean numéricos.
6. **Refactor de rutas (backend)**: Se han reorganizado las rutas de la aplicación agrupando los endpoints bajo routes/api para mejorar la estructura del proyecto, facilitar el mantenimiento y centralizar la gestión de las rutas de la API.

### **Respuestas de Slack**

**Laura:** He mejorado la interfaz para que sea más clara y fácil de entender para el cliente, añadiendo el importe estimado de la factura mensual. La comparación con baterías queda pendiente para una próxima versión, ya que depende del tamaño y capacidad elegidos.

**Marc:** He corregido el cálculo del número máximo de paneles que caben en el tejado. También he añadido un aviso indicando que los cálculos son estimaciones y pueden variar según la orientación del tejado. Tu sugerencia de incluir la orientación en el cálculo se tendrá en cuenta para próximas versiones.

**Javier:** He añadido el IVA del 21 % al precio final y la opción de descargar la oferta en PDF, evitando tener que enviar capturas de pantalla.

## **Criterio de priorización**

Se han seleccionado estas correcciones por ser prioritarias para mejorar la experiencia comercial, facilitar la comprensión de las ofertas por parte de los clientes y evitar mostrar información incorrecta.

Las mejoras que no se han implementado no se consideran urgentes, pero podrán valorarse y discutirse con el equipo para incluirlas en futuras versiones, siempre que se aprueben.

También se ha tenido en cuenta la opinión de Javier, como responsable de ventas, dando especial importancia a sus necesidades y prioridades dentro del área comercial.

### ¿Qué haría con más tiempo?

- **Orientación del tejado:** Añadir la orientación como variable en los cálculos para obtener estimaciones de producción y ahorro más precisas.
- **Baterías:** Implementar una comparativa de resultados y costes entre instalaciones con y sin baterías, teniendo en cuenta su capacidad.
- **Envío por email:** Crear un endpoint y un campo para introducir el email del cliente y enviarle directamente los resultados de la simulación.
- **Ejemplos de ahorro reales:** Mostrar ejemplos de instalaciones y ahorros reales de clientes de la misma zona para ofrecer referencias más cercanas y facilitar la comprensión de los resultados.

### Diseño y experiencia de usuario

- **Mejora de la interfaz:** Simplificar y reorganizar la UI para reducir la carga visual y evitar abrumar al usuario.
- **Tercera columna – Valor de factura:** Añadir el importe estimado de la factura mensual para facilitar al cliente la comprensión del ahorro.
- **Ayudas visuales y textos informativos:** Graficos para facilitar la comprensión de los valores y resultados de la calculadora.
