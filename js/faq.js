document.addEventListener("DOMContentLoaded", () => {

    const acordeon = document.getElementById("acordeonFaq");

    if (!acordeon) {
        return;
    }

    const preguntas = acordeon.querySelectorAll(".faq-question");


    preguntas.forEach(pregunta => {

        pregunta.addEventListener("click", () => {

            const estabaAbierta =
                pregunta.getAttribute("aria-expanded") === "true";

            const idPanel = pregunta.getAttribute("aria-controls");
            const panel = document.getElementById(idPanel);

            // cerrar todas las respuestas
            preguntas.forEach(otraPregunta => {

                const otroId = otraPregunta.getAttribute("aria-controls");
                const otroPanel = document.getElementById(otroId);

                otraPregunta.setAttribute("aria-expanded", "false");

                otroPanel.hidden = true;

                const icono = otraPregunta.querySelector(".faq-icon");
                icono.textContent = "+";

            });


            // abrir la respuesta seleccionada
            if (!estabaAbierta) {

                pregunta.setAttribute("aria-expanded", "true");

                panel.hidden = false;

                const icono = pregunta.querySelector(".faq-icon");
                icono.textContent = "−";

            }

        });

    });

});
