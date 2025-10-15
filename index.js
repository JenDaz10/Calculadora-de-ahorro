// 🔹 Guardaremos cada gasto como { nombre, monto }
let listaGastos = [];

// Elementos del DOM
const totalGastosSpan = document.getElementById('totalGastos');
const gastosListaDiv = document.getElementById('gastos-lista');

function renderGastos() {
  const total = listaGastos.reduce((acc, g) => acc + g.monto, 0);
  totalGastosSpan.textContent = total;
  gastosListaDiv.innerHTML = '';

  listaGastos.forEach((gasto, i) => {
    const p = document.createElement('p');
    p.textContent = `${gasto.nombre}: $${gasto.monto.toLocaleString()} `;

    // Botón Editar
    const btnEditar = document.createElement('button');
    btnEditar.textContent = 'Editar';
    btnEditar.addEventListener('click', () => {
      const nuevoNombre = prompt('Nuevo nombre del gasto:', gasto.nombre);
      if (nuevoNombre === null) return; // Cancelado
      const nuevoMonto = parseInt(prompt('Nuevo monto ($):', gasto.monto));
      if (isNaN(nuevoMonto) || nuevoMonto <= 0) return;

      listaGastos[i].nombre = nuevoNombre.trim();
      listaGastos[i].monto = nuevoMonto;
      renderGastos(); // volver a mostrar la lista y recalcular total
    });

    // Botón Eliminar
    const btnEliminar = document.createElement('button');
    btnEliminar.textContent = 'Eliminar';
    btnEliminar.addEventListener('click', () => {
      listaGastos.splice(i, 1);
      renderGastos();
    });

    p.appendChild(btnEditar);
    p.appendChild(btnEliminar);
    gastosListaDiv.appendChild(p);
  });
}

// 🔹 Agregar gasto al array
document.getElementById('agregarGasto').addEventListener('click', () => {
  const nombre = document.getElementById('nombreGasto').value.trim();
  const monto = parseInt(document.getElementById('montoGasto').value);

  if (!nombre || isNaN(monto) || monto <= 0) return;

  listaGastos.push({ nombre, monto }); // Guardar en el array
  renderGastos();                       // Recalcular y mostrar

  // Limpiar inputs
  document.getElementById('nombreGasto').value = '';
  document.getElementById('montoGasto').value = '';
});

document.getElementById('terminarGastos').addEventListener('click', () => {
  alert('Ya no se agregarán más gastos. Continúa con los cálculos.');
});

// 🔹 Calcular resultados
document.getElementById('calcular').addEventListener('click', () => {
  const presupuesto = parseInt(document.getElementById('presupuesto').value);
  const porcentaje = parseFloat(document.getElementById('porcentaje').value);
  const meta = parseInt(document.getElementById('meta').value);

  if (isNaN(presupuesto) || isNaN(porcentaje) || isNaN(meta)) {
    alert('Completa todos los campos');
    return;
  }

  const gastosTotales = listaGastos.reduce((acc, g) => acc + g.monto, 0);
  const resto = presupuesto - gastosTotales;
  const ahorro = resto * porcentaje;
  const meses = ahorro > 0 ? Math.ceil(meta / ahorro) : Infinity;

  const resultado = `
    💵 Presupuesto: $${presupuesto.toLocaleString()}
    <br>💸 Gastos totales: $${gastosTotales.toLocaleString()}
    <br>📉 Resto disponible: $${resto.toLocaleString()}
    <br>💾 Ahorro sugerido: $${ahorro.toLocaleString()} por mes
    <br>⏳ Meses para alcanzar meta de $${meta.toLocaleString()}:
        ${meses === Infinity ? 'No es posible (ahorro <= 0)' : meses}
  `;

  document.getElementById('resultado').innerHTML = resultado;
});
