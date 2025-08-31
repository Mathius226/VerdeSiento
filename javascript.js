const tarjetas = document.querySelectorAll(".tarjeta.servicio");
const titulo = document.getElementById("titulo-descripcion");
const contenido = document.getElementById("contenido-descripcion");

// Contenedor principal de la tarjeta grande
const contenedor = document.querySelector(".tarjeta-descripcion");

// Imagen que se actualizará dinámicamente
let imagen = document.createElement("img");
imagen.classList.add("imagen-servicio", "fade-in");

//Datos servicios
const datosServicios = {
  1: {
    titulo: "Talleres de Reconexión",
    descripcion: "Reconecta con tu sabiduría interior y la energía vital de la naturaleza a través de experiencias diseñadas para despertar tus sentidos, calmar tu mente y abrir tu corazón. Nuestros talleres integran meditación, movimiento consciente y saberes ancestrales en escenarios vivos y naturales.\nDescubre las experiencias que transforman y siente el llamado de la Tierra.",
    imagen: "img/servicio1.png"
  },
  2: {
    titulo: "Plantas Medicinales y Botánica",
    descripcion: "Camina entre senderos vivos, aprende sobre plantas que nutren y sanan, y déjate guiar por una sabiduría que florece en cada hoja. Explora botánica aplicada, usos tradicionales y prácticas de autocuidado natural.\nAdquiere nuestros productos botánicos y siembra bienestar en tu vida.",
    imagen: "img/servicio2.png"
  },
  3: {
    titulo: "Bioconstrucción",
    descripcion: "Inspiramos formas de habitar más armónicas con la Tierra. Conoce de cerca espacios construidos con materiales nobles, técnicas sustentables y diseños que respiran junto al bosque. Aprende, inspírate o inicia tu propio proyecto.\nAgenda una visita guiada y transforma tu manera de habitar.",
    imagen: "img/servicio3.png"
  },
  4: {
    titulo: "Refugio",
    descripcion: "Hospédate en una cabaña de tres niveles hecha en bioconstrucción, inmersa en el corazón de VerdeSiento. Vive la calidez del campo, cocina en leña, fogata bajo las estrellas, senderos, meditación y la acogida de una familia que eligió la vida consciente.\nReserva tu estadía y regálate un descanso que nutre.",
    imagen: "img/servicio4.png"
  },
  5: {
    titulo: "Asesorías en Finca",
    descripcion: "¿Tienes una finca o sueñas con una? Te acompañamos desde la semilla hasta la cosecha con asesorías prácticas en agroecología, permacultura, bioconstrucción y sostenibilidad aplicada.Solicita una asesoría y empieza a sembrar futuro hoy.",
    imagen: "img/servicio5.png"
  }
};


tarjetas.forEach((tarjeta) => {
  tarjeta.addEventListener("click", () => {
    const id = tarjeta.getAttribute("data-servicio");
    const data = datosServicios[id];

    // Actualizar contenido
    titulo.textContent = data.titulo;
    contenido.textContent = data.descripcion;
    imagen.src = data.imagen;

    // Reiniciar animaciones (imagen, título y texto)
    [titulo, contenido, imagen].forEach(el => {
      el.classList.remove("fade-in");
      void el.offsetWidth;
      el.classList.add("fade-in");
    });

    // Asegura que la imagen siempre esté antes del contenido
    if (contenido.previousSibling !== imagen) {
      contenedor.insertBefore(imagen, contenido);
    }

    // Marcar tarjeta activa
    tarjetas.forEach(t => t.classList.remove("activa"));
    tarjeta.classList.add("activa");
  });
});

const secciones = document.querySelectorAll("section");
const enlaces = document.querySelectorAll(".nav-link");

window.addEventListener("scroll", () => {
  let scrollPos = window.scrollY + 150;

  secciones.forEach((seccion) => {
    const top = seccion.offsetTop;
    const bottom = top + seccion.offsetHeight;
    const id = seccion.getAttribute("id");

    if (scrollPos >= top && scrollPos < bottom) {
      enlaces.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === `#${id}`) {
          link.classList.add("active");
        }
      });
    }
  });
});
const formulario = document.getElementById("formulario-contacto");
const mensaje = document.getElementById("mensaje-enviado");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const mensaje = document.getElementById("mensaje-exito");
  mensaje.classList.add("mostrar");

  setTimeout(() => {
    mensaje.classList.remove("mostrar");
  }, 4000); // Oculta luego de 4 segundos
});

