document.addEventListener("DOMContentLoaded", () => {

    const carrusel = document.getElementById("carruselTestimonios");
    const diapositivas = Array.from(
        document.querySelectorAll(".testimonial-slide")
    );

    const indicadores = Array.from(
        document.querySelectorAll(".testimonial-dot")
    );

    const anterior = document.getElementById("testimonioAnterior");
    const siguiente = document.getElementById("testimonioSiguiente");
    const contador = document.getElementById("contadorTestimonios");

    if (
        !carrusel ||
        diapositivas.length === 0 ||
        diapositivas.length !== indicadores.length ||
        !anterior ||
        !siguiente ||
        !contador
    ) {
        return;
    }

    let indiceActual = 0;


    function mostrarTestimonio(indice) {

        indiceActual = (indice + diapositivas.length) % diapositivas.length;

        diapositivas.forEach((diapositiva, posicion) => {

            const activo = posicion === indiceActual;

            diapositiva.hidden = !activo;

            diapositiva.setAttribute(
                "aria-hidden",
                activo ? "false" : "true"
            );

            diapositiva.classList.toggle("active", activo);

        });


        indicadores.forEach((indicador, posicion) => {

            const activo = posicion === indiceActual;

            indicador.classList.toggle("active", activo);

            indicador.setAttribute(
                "aria-current",
                activo ? "true" : "false"
            );

        });


        contador.textContent =
            `${indiceActual + 1} de ${diapositivas.length}`;

    }


    anterior.addEventListener("click", () => {
        mostrarTestimonio(indiceActual - 1);
    });


    siguiente.addEventListener("click", () => {
        mostrarTestimonio(indiceActual + 1);
    });


    indicadores.forEach((indicador, indice) => {

        indicador.addEventListener("click", () => {
            mostrarTestimonio(indice);
        });

    });


    carrusel.addEventListener("keydown", (evento) => {

        if (evento.key === "ArrowRight") {

            evento.preventDefault();
            mostrarTestimonio(indiceActual + 1);

        }

        if (evento.key === "ArrowLeft") {

            evento.preventDefault();
            mostrarTestimonio(indiceActual - 1);

        }

    });


    mostrarTestimonio(0);

});
