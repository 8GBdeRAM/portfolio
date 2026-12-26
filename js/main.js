// ============ Ventanas de la portada ============
// Al pulsar una, pasa delante y las que tenía encima bajan un puesto.
const mesa = document.querySelector('.ventanas');
const ventanas = [...document.querySelectorAll('.ventana')];

function traerDelante(elegida) {
  const lugar = Number(elegida.dataset.lugar);
  for (const ventana of ventanas) {
    const suLugar = Number(ventana.dataset.lugar);
    if (suLugar < lugar) ventana.dataset.lugar = suLugar + 1;
  }
  elegida.dataset.lugar = 1;
}

// Se mueven arrastrando la barra. La posición va en % para que aguante si cambia el tamaño de la página.
function permitirArrastrar(ventana) {
  const barra = ventana.querySelector('.ventana-barra');
  let agarre = null;

  barra.addEventListener('pointerdown', (evento) => {
    if (evento.button !== 0) return;
    traerDelante(ventana);
    agarre = { x: evento.clientX - ventana.offsetLeft, y: evento.clientY - ventana.offsetTop };
    barra.setPointerCapture(evento.pointerId);
  });

  barra.addEventListener('pointermove', (evento) => {
    if (!agarre) return;
    // No se puede sacar del todo: siempre queda un trozo de barra a la vista.
    const x = Math.min(Math.max(evento.clientX - agarre.x, -ventana.offsetWidth * 0.6), mesa.clientWidth - 80);
    const y = Math.min(Math.max(evento.clientY - agarre.y, 0), mesa.clientHeight - barra.offsetHeight);
    ventana.style.left = (x / mesa.clientWidth) * 100 + '%';
    ventana.style.top = (y / mesa.clientHeight) * 100 + '%';
  });

  const soltar = () => { agarre = null; };
  barra.addEventListener('pointerup', soltar);
  barra.addEventListener('pointercancel', soltar);
}

for (const ventana of ventanas) {
  ventana.addEventListener('click', () => traerDelante(ventana));
  permitirArrastrar(ventana);
}

// ============ Menú ============
// Marca la sección que se está viendo.
const enlaces = [...document.querySelectorAll('.menu a')];

function marcarSeccion() {
  const pagina = document.documentElement;
  const alFinal = window.innerHeight + window.scrollY >= pagina.scrollHeight - 2;

  // La actual es la última que ha pasado de la mitad de la pantalla.
  // Abajo del todo es siempre la última, aunque sea corta.
  let actual = null;
  for (const enlace of enlaces) {
    const seccion = document.querySelector(enlace.hash);
    if (alFinal || seccion.getBoundingClientRect().top <= window.innerHeight / 2) actual = enlace;
  }

  for (const enlace of enlaces) {
    if (enlace === actual) enlace.setAttribute('aria-current', 'true');
    else enlace.removeAttribute('aria-current');
  }
}

window.addEventListener('scroll', marcarSeccion, { passive: true });
window.addEventListener('resize', marcarSeccion);
marcarSeccion();
