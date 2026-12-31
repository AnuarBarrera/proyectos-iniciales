// Configuración de la API
function obtenerIconoDeporte(deporte) {
  const iconos = {
    soccer: '⚽',
    basketball: '🏀',
    baseball: '⚾',
    football: '🏈',
    default: '🎮'
  };
  return iconos[deporte] || iconos.default;
}

const SPORTS_CONFIG = {
  soccer: {
    sport: 'soccer',
    leagues: ['esp.1', 'eng.1', 'mex.1']
  },
  basketball: {
    sport: 'basketball',
    leagues: ['nba']
  },
  baseball: {
    sport: 'baseball',
    leagues: ['mlb']
  },
  football: {
    sport: 'football',
    leagues: ['nfl']
  }
};

const fetchWithTimeout = async (url, timeout = 8000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  
  try {
    console.log('Iniciando fetch para:', url);
    const response = await fetch(url, { 
      signal: controller.signal,
      mode: 'cors',
      headers: {
        'Accept': 'application/json'
      }
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    console.error('Error en fetchWithTimeout:', {
      url,
      errorMessage: error.message,
      errorName: error.name
    });
    throw error;
  }
}

async function obtenerResultadosDeportivos() {
  try {
    const resultados = [];
    
    for (const sport of Object.values(SPORTS_CONFIG)) {
      for (const league of sport.leagues) {
        try {
          const url = `https://site.api.espn.com/apis/site/v2/sports/${sport.sport}/${league}/scoreboard`;
          const response = await fetchWithTimeout(url);
          
          if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
          }
          
          const data = await response.json();
          
          if (!data.events) {
            console.warn(`No hay eventos para la liga ${league}`);
            continue;
          }
          
          data.events.forEach(event => {
            const status = event.status.type.state;
            if (status === 'in' || status === 'post') {
              const local = event.competitions[0].competitors[0];
              const visitante = event.competitions[0].competitors[1];
              
              resultados.push({
                deporte: sport.sport,
                equipoLocal: local.team.abbreviation || local.team.shortDisplayName,
                equipoVisitante: visitante.team.abbreviation || visitante.team.shortDisplayName,
                resultado: `${local.score}-${visitante.score}`,
                enVivo: status === 'in'
              });
            }
          });
          
        } catch (leagueError) {
          console.error(`Error al obtener datos de la liga ${league}:`, leagueError);
          continue;
        }
      }
    }
    
    return resultados;
    
  } catch (error) {
    console.error('Error general en obtenerResultadosDeportivos:', error);
    throw error;
  }
}

function actualizarBannerDeportivo(resultados) {
  const carrusel = document.querySelector('.banner-deportivo .carrusel');
  carrusel.innerHTML = '';
  
  if (!resultados || resultados.length === 0) {
    const mensajeError = document.createElement('div');
    mensajeError.className = 'partido mensaje-error';
    mensajeError.innerHTML = `
      <span class="deporte-icon">⚠️</span>
      <span class="mensaje">No hay resultados disponibles en este momento</span>
    `;
    carrusel.appendChild(mensajeError);
    return;
  }

  // Eliminar el estilo anterior si existe
  const oldStyle = document.getElementById('banner-animation-style');
  if (oldStyle) {
    oldStyle.remove();
  }

  const duracionPorResultado = 5;
  const duracionTotal = resultados.length * duracionPorResultado;
  
  // Crear nuevo elemento de estilo
  const styleElement = document.createElement('style');
  styleElement.id = 'banner-animation-style';
  
  // Definir la animación base
  let cssRules = `
    @keyframes slide-item {
      0%, 5% {
        transform: translateX(100%);
        opacity: 0;
      }
      10%, 40% {
        transform: translateX(0);
        opacity: 1;
      }
      45%, 100% {
        transform: translateX(-100%);
        opacity: 0;
      }
    }
  `;
  
  // Crear los elementos del partido
  resultados.forEach((partido, index) => {
    const partidoElement = document.createElement('div');
    partidoElement.className = 'partido';
    const deporteIcon = obtenerIconoDeporte(partido.deporte);
    
    partidoElement.innerHTML = `
      <span class="deporte-icon">${deporteIcon}</span>
      <span class="equipo-local">${partido.equipoLocal}</span>
      <span class="resultado ${partido.enVivo ? 'en-vivo' : ''}">${partido.resultado}</span>
      <span class="equipo-visitante">${partido.equipoVisitante}</span>
    `;
    
    // Calcular el delay para cada elemento
    const delay = index * duracionPorResultado;
    
    // Agregar reglas específicas para este elemento
    cssRules += `
      .banner-deportivo .carrusel .partido:nth-child(${index + 1}) {
        animation: slide-item ${duracionTotal}s linear infinite;
        animation-delay: -${delay}s;
      }
    `;
    
    carrusel.appendChild(partidoElement);
  });
  
  styleElement.textContent = cssRules;
  document.head.appendChild(styleElement);
}

async function inicializarBannerDeportivo() {
  const carrusel = document.querySelector('.banner-deportivo .carrusel');
  
  carrusel.innerHTML = `
    <div class="partido estado-carga">
      <span class="deporte-icon">⌛</span>
      <span class="mensaje">Cargando resultados deportivos...</span>
    </div>
  `;
  
  try {
    const resultados = await obtenerResultadosDeportivos();
    
    if (!resultados || resultados.length === 0) {
      throw new Error('No se obtuvieron resultados');
    }
    
    actualizarBannerDeportivo(resultados);
    
    setInterval(async () => {
      try {
        const nuevosResultados = await obtenerResultadosDeportivos();
        actualizarBannerDeportivo(nuevosResultados);
      } catch (error) {
        console.error('Error en la actualización automática:', error);
      }
    }, 15 * 60 * 1000);
    
  } catch (error) {
    console.error('Error en la inicialización del banner:', error);
    carrusel.innerHTML = `
      <div class="partido estado-error">
        <span class="deporte-icon">❌</span>
        <span class="mensaje">Error al cargar los resultados deportivos: ${error.message}</span>
      </div>
    `;
  }
}

document.addEventListener("DOMContentLoaded", inicializarBannerDeportivo);