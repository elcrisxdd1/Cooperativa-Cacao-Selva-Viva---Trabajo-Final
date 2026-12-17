document.addEventListener("DOMContentLoaded", () => {

    const botonesGaleria = document.querySelectorAll(".gallery-open");

    const modalElemento = document.getElementById("galeriaLightbox");
    const imagenAmpliada = document.getElementById("lightboxImagen");
    const tituloModal = document.getElementById("lightboxTitulo");

    if (!modalElemento || !imagenAmpliada || !tituloModal) {
        return;
    }

    const lightbox = bootstrap.Modal.getOrCreateInstance(modalElemento);


    // comprobar si las fotografias estan disponibles
    botonesGaleria.forEach(boton => {

        const imagen = boton.querySelector(".gallery-image");

        if (!imagen) {
            return;
        }

        function comprobarImagen() {

            const cargada = imagen.complete && imagen.naturalWidth > 0;

            boton.disabled = !cargada;

            boton.classList.toggle("is-loaded", cargada);

        }

        imagen.addEventListener("load", comprobarImagen);

        imagen.addEventListener("error", comprobarImagen);

        if (imagen.complete) {
            comprobarImagen();
        }


        // abrir fotografia ampliada
        boton.addEventListener("click", () => {

            if (!imagen.complete || imagen.naturalWidth === 0) {
                return;
            }

            imagenAmpliada.src = imagen.currentSrc || imagen.src;
            imagenAmpliada.alt = imagen.alt;

            tituloModal.textContent = boton.dataset.titulo;

            lightbox.show();

        });

    });


    // limpiar la imagen al cerrar el lightbox
    modalElemento.addEventListener("hidden.bs.modal", () => {

        imagenAmpliada.removeAttribute("src");
        imagenAmpliada.alt = "";

    });

});
