// Botón de modo claro / oscuro.
// El tema vive en <html data-tema="claro|oscuro">: el CSS cambia los colores según ese atributo.
(function () {
  var boton = document.querySelector('.boton-tema');
  if (!boton) return;

  function ponerEtiqueta() {
    var oscuro = document.documentElement.dataset.tema === 'oscuro';
    // El lector de pantalla dice lo que hará el botón, no el estado actual.
    boton.setAttribute('aria-label', oscuro ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro');
  }

  boton.addEventListener('click', function () {
    var nuevo = document.documentElement.dataset.tema === 'oscuro' ? 'claro' : 'oscuro';
    document.documentElement.dataset.tema = nuevo;
    // Se guarda para la próxima visita. Si el navegador no deja guardar, no pasa nada.
    try { localStorage.setItem('tema', nuevo); } catch (e) {}
    ponerEtiqueta();
  });

  ponerEtiqueta();
})();
