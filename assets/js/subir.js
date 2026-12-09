// Botón de volver arriba.
// Aparece cuando has bajado más de una pantalla, así está a mano al llegar al final
// sin estorbar mientras lees el principio.
(function () {
  var boton = document.querySelector('.subir');
  if (!boton) return;

  function actualizar() {
    var bajado = window.scrollY > window.innerHeight;
    boton.classList.toggle('visible', bajado);
  }

  boton.addEventListener('click', function () {
    // El desplazamiento suave lo pone el CSS (scroll-behavior), que ya se apaga
    // si el sistema pide reducir el movimiento.
    window.scrollTo(0, 0);
    // Devolvemos el foco arriba para quien navega con teclado o lector de pantalla.
    var logo = document.querySelector('.logo');
    if (logo) logo.focus({ preventScroll: true });
  });

  window.addEventListener('scroll', actualizar, { passive: true });
  actualizar();
})();
