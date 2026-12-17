document.addEventListener("DOMContentLoaded", () => {

    const menu = document.getElementById("menuPrincipal");

    const botonMenu = document.querySelector(
        '[data-bs-target="#menuPrincipal"]'
    );

    if (!menu || !botonMenu || !window.bootstrap) {
        return;
    }

    const menuMovil = bootstrap.Collapse.getOrCreateInstance(
        menu,
        { toggle: false }
    );


    // cerrar menu al seleccionar un enlace en celulares
    const enlaces = menu.querySelectorAll(".nav-link, .btn-nav-contacto");

    enlaces.forEach(enlace => {

        enlace.addEventListener("click", () => {

            if (window.matchMedia("(max-width: 991.98px)").matches) {

                menuMovil.hide();

            }

        });

    });


    // cerrar menu con escape
    document.addEventListener("keydown", evento => {

        if (
            evento.key === "Escape" &&
            menu.classList.contains("show")
        ) {

            menuMovil.hide();

            botonMenu.focus();

        }

    });

});
