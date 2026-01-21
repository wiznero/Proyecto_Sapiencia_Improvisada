// animacion para el scroll
// 1. El Observador: Es como un guardia de seguridad
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            // Si el elemento es visible en la pantalla
            if (entrada.isIntersecting) {
                // le añadimos la clase 'mostrar' (que tiene la opacidad 1)
                entrada.target.classList.add('mostrar');
            } else {
                //  esto es para que desaparezca al subir tambien:
                entrada.target.classList.remove('mostrar');
            }
        });
    });

// 2. Decirle al guardia qué tiene que vigilar
// Seleccionamos todos los elementos que tengan la clase .oculto
    const elementosOcultos = document.querySelectorAll('.oculto');
// Le decimos al observador que vigile cada uno de ellos
    elementosOcultos.forEach((el) => observador.observe(el));


//LOGICA PARA EL LOGIN - REGISTRO
    const botonLogin = document.getElementById("btn-log")
    const botonReg = document.getElementById("btn-reg")
    const formLogin = document.getElementById("form-login")
    const formReg = document.getElementById("form-registro")

    if (botonReg) { // ¿Existe el botón de registro?
        botonReg.addEventListener('click', () => {
            botonLogin.classList.remove('activo');
            botonReg.classList.add('activo');
            formLogin.classList.remove('activo');
            formReg.classList.add('activo');
        });
    }

    if (botonLogin) { // ¿Existe el botón de login?
        botonLogin.addEventListener('click', () => {
            botonLogin.classList.add('activo');
            botonReg.classList.remove('activo');
            formLogin.classList.add('activo');
            formReg.classList.remove('activo');
        });
    }

    /*LÓGICA DE PESTAÑAS (Página Cancillería Arcana)*/

// 1. Buscamos todos los botones y todos los contenidos
const botonesPestanas = document.querySelectorAll('.tab-btn');
const contenidosPestanas = document.querySelectorAll('.tab-content');

// El forEach también es seguro. Si no hay botonesPestanas, simplemente no entra aquí.
botonesPestanas.forEach(boton => {
    boton.addEventListener('click', () => {
        
        // PASO 1: Quitar la clase 'activa' a TODOS los botones
        botonesPestanas.forEach(btn => btn.classList.remove('activa'));
        
        // PASO 2: Ponérsela SOLO al botón que hemos clicado
        boton.classList.add('activa');

        // PASO 3: Averiguar qué pestaña quiere abrir (leemos el data-tab)
        const idDestino = boton.getAttribute('data-tab');

        // PASO 4: Ocultar TODOS los contenidos
        contenidosPestanas.forEach(contenido => contenido.classList.remove('activo'));

        // PASO 5: Mostrar SOLO el contenido que coincida con el ID destino
        // Usamos el mismo truco del "if" para asegurarnos de que existe
        const contenidoDestino = document.getElementById(idDestino);
        if (contenidoDestino) {
            contenidoDestino.classList.add('activo');
        }
    });
});


// funcion para agrandar las imagenes
function abrirModal(elemento) {
    var modal = document.getElementById("modal-imagen");
    var imgModal = document.getElementById("img-en-modal");
    var caption = document.getElementById("caption-modal");
    
    // Si no estamos en la página de academia, el modal no existe.
    // Ponemos un freno aquí para que no de error.
    if (!modal) return; 

    // 1. Buscamos la imagen dentro de la tarjeta clicada
    var imgOriginal = elemento.querySelector("img");
    
    // 2. Buscamos el título. SI NO EXISTE, usamos el texto 'alt' de la imagen
    var tituloElemento = elemento.querySelector("h3");
    var textoTitulo = "";

    if (tituloElemento) {
        textoTitulo = tituloElemento.innerText;
    } else if (imgOriginal) {
        textoTitulo = imgOriginal.alt; // Usamos el nombre alternativo de la foto
    }

    // 3. Mostramos la ventana
    modal.style.display = "flex";
    // Aseguramos que la imagen existe antes de pedir su src
    if (imgOriginal) imgModal.src = imgOriginal.src;
    caption.innerText = textoTitulo;
}

function cerrarModal() {
    var modal = document.getElementById("modal-imagen");
    // Solo intentamos cerrarlo si existe
    if (modal) modal.style.display = "none";
}

// Cierra la modal si haces clic fuera de la foto (en el fondo negro)
window.onclick = function(event) {
    var modal = document.getElementById("modal-imagen");
    // Solo funciona si el modal existe en esta página
    if (modal && event.target == modal) {
        modal.style.display = "none";
    }
}




