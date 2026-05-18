const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function(e){
  e.preventDefault();

  const nombre = document.getElementById("nombre").value;
  const correo = document.getElementById("correo").value;
  const telefono = document.getElementById("telefono").value;

  const tipoSelect = document.getElementById("tipo-laptop");
  const tipo = tipoSelect.options[tipoSelect.selectedIndex].text;

  const usoSelect = document.getElementById("uso-principal");
  const uso = usoSelect.options[usoSelect.selectedIndex].text;

  const presupuesto = document.getElementById("presupuesto").value;
  const mensaje = document.getElementById("mensaje").value;

  const tuCorreo = "tucorreo@gmail.com";
  const asunto = "Nueva Solicitud Laptop";

  const contenido =
`Nombre: ${nombre}
Correo: ${correo}
Telefono: ${telefono}
Uso principal: ${uso}
Presupuesto: ${presupuesto}
Tipo de laptop: ${tipo}

Mensaje:
${mensaje}`;

  window.location.href =
`mailto:${tuCorreo}?subject=${encodeURIComponent(asunto)}&body=${encodeURIComponent(contenido)}`;
});

// SPLASH: mostrar/ocultar pantalla de inicio
document.addEventListener('DOMContentLoaded', function(){
  const splash = document.getElementById('splash');
  const enterBtn = document.getElementById('enter-btn');

  if(document.body) document.body.classList.add('no-scroll');

  const hideSplash = function(){
    if(!splash) return;
    splash.classList.add('hidden');
    if(document.body) document.body.classList.remove('no-scroll');
  };

  async function enterFullScreenAndShow(){
    try{
      const el = document.documentElement;
      if(el.requestFullscreen){
        await el.requestFullscreen();
      } else if(el.webkitRequestFullscreen){
        await el.webkitRequestFullscreen();
      } else if(el.msRequestFullscreen){
        await el.msRequestFullscreen();
      }
    }catch(err){
      console.warn('Solicitud de pantalla completa falló:', err);
    }

    hideSplash();
    const main = document.querySelector('#hero-laptops');
    if(main) main.scrollIntoView({behavior:'smooth'});
  }

  if(enterBtn){
    enterBtn.addEventListener('click', function(e){
      e.stopPropagation();
      enterFullScreenAndShow();
    });
  }

  if(splash){
    splash.addEventListener('click', function(e){
      if(e.target === splash || e.target.classList.contains('splash-logo')){
        enterFullScreenAndShow();
      }
    });
  }

  document.addEventListener('keydown', function(e){
    if(e.key === 'Enter' && splash && !splash.classList.contains('hidden')){
      enterFullScreenAndShow();
    }
  });
});
