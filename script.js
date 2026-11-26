// Cambia esta dirección por tu correo real para recibir los mensajes.
const correoDestino = 'TU_CORREO@EJEMPLO.COM';

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton.addEventListener('click', () => {
  const abierto = nav.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(abierto));
  menuButton.textContent = abierto ? '✕' : '☰';
});

document.querySelectorAll('.nav a').forEach(enlace => {
  enlace.addEventListener('click', () => {
    nav.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.textContent = '☰';
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

document.getElementById('contact-form').addEventListener('submit', event => {
  event.preventDefault();
  if (correoDestino === 'TU_CORREO@EJEMPLO.COM') {
    alert('Antes de usar el formulario, abre script.js y escribe tu correo real en la variable correoDestino.');
    return;
  }
  const datos = new FormData(event.target);
  const asunto = encodeURIComponent('Consulta sobre servicios de arbitraje');
  const cuerpo = encodeURIComponent(`Nombre: ${datos.get('name')}\nCorreo: ${datos.get('email')}\n\nMensaje:\n${datos.get('message')}`);
  window.location.href = `mailto:${correoDestino}?subject=${asunto}&body=${cuerpo}`;
});
