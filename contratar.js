document.addEventListener('DOMContentLoaded', function() {
  // Obtener los parámetros de la URL
  const urlParams = new URLSearchParams(window.location.search);
  const planId = urlParams.get('plan');
  
  // Datos de todos los planes (deberían coincidir con los de prueba.html)
  const planes = {
    'turbo-1000': {
      nombre: 'Turbo 1000',
      velocidad: '100 Mbps',
      precio: '$15.50*',
      duracion: '1 mes',
      detalles: [
        'Booster: 1 zonas Wi‑Fi',
        'Gift-Card de Google',
        'Después de la promoción a: $18 + IVA'
      ],
      precioNormal: '$18 + IVA'
    },
    'turbo-2000':{
      nombre: 'Turbo 2000',
      velocidad: '300 Mbps',
      precio: '$18.50*',
      duracion: '3 meses',
      detalles: [
        'Booster: 1 zonas Wi‑Fi',
        'Gift-Card de Google',
        'Después de la promoción a: $20 + IVA'
      ],
      precioNormal: '$20 + IVA'
    },
    'turbo-3000':{
      nombre: 'Turbo 3000',
      velocidad: '500 Mbps',
      precio: '$20.50*',
      duracion: '3 meses',
      detalles: [
        'Booster: 1 zonas Wi‑Fi',
        'HBO MAX 1 mes',
        'Después de la promoción a: $25 + IVA'
      ],
      precioNormal: '$25 + IVA'
    },
    'fast-turbo':{
      nombre: 'Fast Turbo',
      velocidad: '1000 Mbps',
      precio: '$31.50*',
      duracion: '6 meses',
      detalles: [
        'Booster: 2 zonas Wi‑Fi',
        'HBO MAX 3 meses',
        'Después de la promoción a: $45 + IVA'
      ],
      precioNormal: '$45 + IVA'
    },
    'turbo-master':{
      nombre: 'Turbo Master',
      velocidad: '2500 Mbps',
      precio: '$50.50*',
      duracion: '9 meses',
      detalles: [
        'Booster: 5 zonas Wi‑Fi',
        'HBO MAX 6 meses',
        'Después de la promoción a: $70 + IVA'
      ],
      precioNormal: '$70 + IVA'
    },
    'turbo-pro':{
      nombre: 'Turbo Pro',
      velocidad: '5000 Mbps',
      precio: '$85.50*',
      duracion: '12 meses',
      detalles: [
        'Booster: 8 zonas Wi‑Fi',
        'HBO MAX 12 meses',
        'Después de la promoción a: $110 + IVA',
        'Valido solo para: Quito, Guayaquil y Manta'
      ],
      precioNormal: '$110 + IVA'
    }
    // Agrega los otros planes aquí con la misma estructura
  };

  // Mostrar los detalles del plan seleccionado
  if (planId && planes[planId]) {
    const plan = planes[planId];
    const planDetalle = document.querySelector('.plan-detalle');
    
    planDetalle.innerHTML = `
      <h2>${plan.nombre}</h2>
      <p>${plan.velocidad} por <strong>${plan.precio}</strong> + IVA (${plan.duracion})</p>
      <ul>
        ${plan.detalles.map(detalle => `<li>${detalle}</li>`).join('')}
      </ul>
      <p class="precio-normal">Precio normal: ${plan.precioNormal}</p>
    `;
    
    document.getElementById('plan-seleccionado').value = plan.nombre;
  }

  // Manejar el envío del formulario
  document.getElementById('form-contrato').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Mostrar el modal
    const modal = document.getElementById('modal-confirmacion');
    modal.style.display = 'flex';
    
    // Opcional: Limpiar el formulario después de enviar
    this.reset();
  });

  // Cerrar el modal al hacer clic en el botón
  document.getElementById('cerrar-modal').addEventListener('click', function() {
    const modal = document.getElementById('modal-confirmacion');
    modal.style.display = 'none';
  });

  // Cerrar el modal al hacer clic fuera del contenido
  document.getElementById('modal-confirmacion').addEventListener('click', function(e) {
    if (e.target === this) {
      this.style.display = 'none';
    }
  });
});