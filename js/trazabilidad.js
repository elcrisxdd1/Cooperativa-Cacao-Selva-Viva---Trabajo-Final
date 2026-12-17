document.addEventListener("DOMContentLoaded", async () => {

    const listaPestanas = document.querySelector(".trace-tabs");
    const pestanas = Array.from(document.querySelectorAll(".trace-tab"));

    const panel = document.getElementById("panel-trazabilidad");
    const numero = document.getElementById("trazabilidad-numero");
    const titulo = document.getElementById("trazabilidad-titulo");
    const descripcion = document.getElementById("trazabilidad-descripcion");
    const imagen = document.getElementById("trazabilidad-imagen");

    const botonAnterior = document.getElementById("etapa-anterior");
    const botonSiguiente = document.getElementById("etapa-siguiente");

    if (
        !listaPestanas ||
        !panel ||
        !numero ||
        !titulo ||
        !descripcion ||
        !imagen ||
        !botonAnterior ||
        !botonSiguiente ||
        pestanas.length === 0
    ) {
        return;
    }

    let etapas = [];
    let indiceActual = 0;

    // cargar las etapas desde json
    try {

        const respuesta = await fetch("data/trazabilidad.json");

        if (!respuesta.ok) {
            throw new Error("No se pudo cargar el archivo JSON.");
        }

        const datos = await respuesta.json();

        if (!Array.isArray(datos.etapas) || datos.etapas.length !== pestanas.length) {
            throw new Error("La información de las etapas no es válida.");
        }

        etapas = datos.etapas;

    } catch (error) {

        console.error("Error en la trazabilidad:", error);

        descripcion.textContent =
            "No se pudo cargar la información de las etapas. Comprueba que el archivo JSON exista y que estés utilizando Live Server.";

        botonAnterior.disabled = true;
        botonSiguiente.disabled = true;

        pestanas.forEach(pestana => {
            pestana.disabled = true;
        });

        return;
    }


    // mostrar la etapa seleccionada
    function mostrarEtapa(indice, moverFoco = false) {

        if (indice < 0 || indice >= etapas.length) {
            return;
        }

        indiceActual = indice;

        const etapa = etapas[indice];

        pestanas.forEach((pestana, posicion) => {

            const seleccionada = posicion === indice;

            pestana.classList.toggle("active", seleccionada);

            pestana.setAttribute(
                "aria-selected",
                seleccionada ? "true" : "false"
            );

            pestana.setAttribute(
                "tabindex",
                seleccionada ? "0" : "-1"
            );

        });

        panel.setAttribute("aria-labelledby", pestanas[indice].id);

        numero.textContent = etapa.numero;
        titulo.textContent = etapa.titulo;
        descripcion.textContent = etapa.descripcion;

        imagen.src = etapa.imagen;
        imagen.alt = etapa.alt;

        botonAnterior.disabled = indice === 0;
        botonSiguiente.disabled = indice === etapas.length - 1;

        if (moverFoco) {
            pestanas[indice].focus();
        }

    }


    // seleccionar una etapa con el mouse
    pestanas.forEach((pestana, indice) => {

        pestana.addEventListener("click", () => {
            mostrarEtapa(indice);
        });

        // navegacion accesible con teclado
        pestana.addEventListener("keydown", (evento) => {

            let nuevoIndice = indiceActual;

            switch (evento.key) {

                case "ArrowRight":
                    nuevoIndice = (indiceActual + 1) % etapas.length;
                    break;

                case "ArrowLeft":
                    nuevoIndice = (indiceActual - 1 + etapas.length) % etapas.length;
                    break;

                case "Home":
                    nuevoIndice = 0;
                    break;

                case "End":
                    nuevoIndice = etapas.length - 1;
                    break;

                default:
                    return;

            }

            evento.preventDefault();

            mostrarEtapa(nuevoIndice, true);

        });

    });


    // boton para avanzar
    botonSiguiente.addEventListener("click", () => {

        mostrarEtapa(indiceActual + 1);

    });


    // boton para retroceder
    botonAnterior.addEventListener("click", () => {

        mostrarEtapa(indiceActual - 1);

    });


    // mostrar la primera etapa al iniciar
    mostrarEtapa(0);

});
