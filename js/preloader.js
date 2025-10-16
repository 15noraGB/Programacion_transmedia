// Sistema de preloader - EXCLUYE "SOBRE NOSOTROS"
document.addEventListener('DOMContentLoaded', function() {
  const preloader = document.getElementById('preloader');
  const progressBar = document.querySelector('.progress');
  const loadingText = document.querySelector('.loading-text');
  const rocket = document.querySelector('.rocket');
  
  // Textos para la secuencia de carga
  const loadingSteps = [
    "Iniciando secuencia de despegue...",
    "Verificando sistemas...",
    "Calibrando navegación...",
    "Listo para el despegue!",
    "¡Despegando!"
  ];
  
  // Función para mostrar el preloader
  function showPreloader() {
    preloader.classList.add('active');
    
    let step = 0;
    const textInterval = setInterval(() => {
      if (step < loadingSteps.length) {
        loadingText.textContent = loadingSteps[step];
        step++;
      } else {
        clearInterval(textInterval);
      }
    }, 600);
    
    // Animación de la barra de progreso
    setTimeout(() => {
      progressBar.style.width = '100%';
    }, 100);
    
    // Animación final del cohete
    setTimeout(() => {
      rocket.style.animation = 'launch 2s ease-in-out forwards';
    }, 2500);
  }
  
  // Función para ocultar el preloader
  function hidePreloader() {
    setTimeout(() => {
      preloader.classList.remove('active');
      // Resetear animaciones
      progressBar.style.width = '0%';
      rocket.style.animation = 'float 3s ease-in-out infinite';
    }, 3500);
  }
  
  // Mostrar preloader al cargar la página
  window.addEventListener('load', function() {
    setTimeout(() => {
      hidePreloader();
    }, 3500);
  });
  
  // Mostrar preloader al hacer clic en enlaces - EXCLUYENDO "SOBRE NOSOTROS"
  document.querySelectorAll('a[href*=".html"]').forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      
      // EXCLUIR "sobre-nosotros.html" - comportamiento normal
      if (href.includes('sobre-nosotros.html')) {
        return; // No hacer nada, enlace normal
      }
      
      // EXCLUIR anclas (#) - comportamiento normal  
      if (href.startsWith('#')) {
        return;
      }
      
      // PARA TODOS LOS DEMÁS ENLACES: mostrar preloader
      e.preventDefault();
      showPreloader();
      setTimeout(() => {
        window.location.href = href;
      }, 3500);
    });
  });
  
  // Animación de lanzamiento
  const style = document.createElement('style');
  style.textContent = `
    @keyframes launch {
      0% { 
        transform: translateY(0) scale(1); 
        opacity: 1;
      }
      50% { 
        transform: translateY(-100px) scale(1.2); 
        opacity: 0.8;
      }
      100% { 
        transform: translateY(-300px) scale(0.5); 
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
});