// Variables
const titulo = "Bienvenido a mi Blog";
const parrafoIntroductorio = "Bienvenido a mi CV en línea. Soy Anuar Barrera, un desarrollador apasionado por crear soluciones tecnológicas innovadoras.Te invito a consultar mi historia laboral y mi portafolio de proyectos para que tengas una mejor nocion de mis conocimientos y aptitudes.";
const historialLaboral = [
  { empresa: "Empresa de ejemplo A", cargo: "Desarrollador", fecha: "2023 a la fecha" },
  { empresa: "Empresa de ejemplo B", cargo: "Analista", fecha: "2020-2023" },
];
const proyectos = [
  { nombre: "Proyecto X", descripcion: "Desarrollo de una aplicación web para gestión de proyectos", tecnologias: ["HTML", "CSS", "JavaScript"] },
  { nombre: "Proyecto Y", descripcion: "Desarrollo de una aplicación móvil para entrega de comida", tecnologias: ["Java", "Android"] },
];
const redesSociales = [
  { nombre: "GitHub", url: "https://www.github.com/AnuarBarrera" },
  { nombre: "LinkedIn", url: "https://www.linkedin.com/in/anuarbarrera" },
];
const fotos = [
  { url: "photos/foto1.svg", descripcion: "Foto 1" },
  { url: "photos/foto2.svg", descripcion: "Foto 2" },
  { url: "photos/foto3.svg", descripcion: "Foto 3" },
];
const fotos2 = [
  { url: "photos/foto1.svg", descripcion: "Foto 1" },
  { url: "photos/foto2.svg", descripcion: "Foto 2" },
  { url: "photos/foto3.svg", descripcion: "Foto 3" },
];

let modal;

// Funciones
function crearModal() {
  if (document.getElementById('modal-redes')) {
    return document.getElementById('modal-redes');
  }
  
  modal = document.createElement("div");
  modal.className = "modal";
  modal.id = "modal-redes";
  modal.style.display = "none"; 
  
  const modalContent = document.createElement("div");
  modalContent.className = "modal-content";
  
  // Botón para cerrar
  const closeBtn = document.createElement("span");
  closeBtn.className = "close-button";
  closeBtn.innerHTML = "&times;";
  closeBtn.onclick = () => {
    modal.style.display = "none";
  };
  
  // Título del modal
  const titulo = document.createElement("h2");
  titulo.textContent = "Mis Redes Sociales";
  titulo.style.color = "white";
  
  // Contenedor de botones
  const botonesContainer = document.createElement("div");
  botonesContainer.className = "modal-buttons";
  
  // Crear botones para cada red social
  redesSociales.forEach(red => {
    const button = document.createElement("a");
    button.href = red.url;
    button.target = "_blank";
    button.className = "modal-button";
    button.textContent = red.nombre;
    botonesContainer.appendChild(button);
  });
  
  modalContent.appendChild(closeBtn);
  modalContent.appendChild(titulo);
  modalContent.appendChild(botonesContainer);
  modal.appendChild(modalContent);
  
  document.body.appendChild(modal);
  
  // Cerrar modal si se hace clic fuera del contenido
  modal.addEventListener('click', function(event) {
    if (event.target === modal) {
      modal.style.display = "none";
    }
  });
  return modal;
}

function crearTitulo() {
  const tituloElement = document.querySelector(".Title");
  tituloElement.textContent = titulo;
}

function crearParrafoIntroductorio() {
  const parrafoElement = document.querySelector(".Parrafo-entrada");
  parrafoElement.textContent = parrafoIntroductorio;
}

function crearBotonesAcceso() {
  const linksAccesosElement = document.querySelector(".Links-accesos");
  const modal = crearModal();
  
  const botones = [
    { texto: "Historial Laboral", url: "#historial-laboral", tipo: "interno"},
    { texto: "Proyectos", url: "#proyectos", tipo: "interno"},
    { texto: "Redes Sociales", tipo: "modal"}
  ];
  
  botones.forEach((boton) => {
    const botonElement = document.createElement("button");
    botonElement.textContent = boton.texto;
    
    botonElement.onclick = () => {
      if (boton.tipo === "interno"){
        const seccion = document.querySelector(boton.url);
        if (seccion){
          seccion.scrollIntoView({ behavior: "smooth" });
        }
      }else if (boton.tipo === "modal"){
        modal.style.display = "block";
      }
    };
    
    linksAccesosElement.appendChild(botonElement);
  });
}

function crearCarruselFotos(fotos,contenedor, tiempoPorFoto = 3) {
  let carruselElement = contenedor.querySelector(".carrusel");
  if(!carruselElement){
    carruselElement = document.createElement("div");
    carruselElement.classList.add("carrusel");
    contenedor.appendChild(carruselElement);
  }
  carruselElement.innerHTML='';
  
  const wrapper = document.createElement("div");
  wrapper.classList.add("carrusel-wrapper");
  const fotosDobles = [...fotos, ...fotos];
  
  fotosDobles.forEach((foto) => {
    const fotoElement = document.createElement("img");
    fotoElement.src = foto.url;
    fotoElement.alt = foto.descripcion;
    wrapper.appendChild(fotoElement)
  });
  
  carruselElement.appendChild(wrapper);
  
// Calcular el tiempo total basado en la cantidad de fotos
  const cantidadFotos = fotos.length;
  const tiempoTotal = tiempoPorFoto * cantidadFotos;

// Calculamos el ancho total del carrusel
  const anchoTotal = fotosDobles.length * 420; // 400px de imagen + 20px de margen
  wrapper.style.setProperty('--carrusel-width', `${anchoTotal}px`);
  
  // Establecer la duración de la animación como una variable CSS personalizada
  wrapper.style.setProperty('--animation-duration', `${tiempoTotal}s`);
}

function crearHistorialLaboral() {
  const historialLaboralElement = document.createElement("div");
  //(link unavailable) = "historial-laboral";
  historialLaboral.forEach((experiencia) => {
    const experienciaElement = document.createElement("p");
    experienciaElement.textContent = `${experiencia.empresa} - ${experiencia.cargo} (${experiencia.fecha})`;
    historialLaboralElement.appendChild(experienciaElement);
  });
  document.body.appendChild(historialLaboralElement);
}

function crearProyectos() {
  const proyectosElement = document.createElement("div");
  //(link unavailable) = "proyectos";
  proyectos.forEach((proyecto) => {
    const proyectoElement = document.createElement("p");
    proyectoElement.textContent = `${proyecto.nombre} - ${proyecto.descripcion} (${proyecto.tecnologias.join(", ")})`;
    proyectosElement.appendChild(proyectoElement);
  });
  document.body.appendChild(proyectosElement);
}

function crearRedesSociales() {
  const redesSocialesElement = document.createElement("div");
  //(link unavailable) = "redes-sociales";
  redesSociales.forEach((red) => {
    const redElement = document.createElement("p");
    redElement.textContent = `${red.nombre} - ${red.url}`;
    redesSocialesElement.appendChild(redElement);
  });
  document.body.appendChild(redesSocialesElement);
}

// Inicialización
document.addEventListener("DOMContentLoaded", function() {
  crearTitulo();
  crearParrafoIntroductorio();
  crearBotonesAcceso();
  /* se crea un contenedor para el carrusel de fotos*/
  const contenedor = document.querySelector(".fotos"); 
  const todasLasFotos = [...fotos, ...fotos2]; // Combinamos todas las fotos
  crearCarruselFotos(todasLasFotos, contenedor, 10);
  crearCarruselFotos(todasLasFotos, contenedor, 10);
  crearHistorialLaboral();
  crearProyectos();
  crearRedesSociales();
});
