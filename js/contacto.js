document.addEventListener("DOMContentLoaded", () => {

    const formulario = document.getElementById("formularioContacto");
    const ruc = document.getElementById("ruc");
    const cantidad = document.getElementById("cantidad");
    const correo = document.getElementById("correo");

    const mensaje = document.getElementById("mensajeFormulario");
    const enlaceWhatsApp = document.getElementById("enlaceWhatsApp");

    if (
        !formulario ||
        !ruc ||
        !cantidad ||
        !correo ||
        !mensaje
    ) {
        return;
    }


    // configurar el numero de whatsapp cuando este disponible
    // formato: 51 seguido de los nueve digitos del celular
    const NUMERO_WHATSAPP = "";

    if (enlaceWhatsApp) {

        if (/^51[0-9]{9}$/.test(NUMERO_WHATSAPP)) {

            const texto = encodeURIComponent(
                "Hola, deseo recibir información sobre los productos de Cacao Selva Viva."
            );

            enlaceWhatsApp.href =
                `https://wa.me/${NUMERO_WHATSAPP}?text=${texto}`;

            enlaceWhatsApp.target = "_blank";
            enlaceWhatsApp.rel = "noopener noreferrer";

            enlaceWhatsApp.removeAttribute("aria-disabled");

        } else {

            enlaceWhatsApp.addEventListener("click", (evento) => {

                evento.preventDefault();

                mensaje.textContent =
                    "El canal de WhatsApp todavía no está configurado. Puedes utilizar el formulario de contacto.";

                mensaje.classList.add("visible");
                mensaje.focus();

            });

        }

    }


    // validar ruc opcional
    function validarRuc() {

        const valor = ruc.value.trim();

        if (valor !== "" && !/^[0-9]{11}$/.test(valor)) {

            ruc.setCustomValidity(
                "El RUC debe contener exactamente 11 dígitos."
            );

        } else {

            ruc.setCustomValidity("");

        }

    }


    // validar correo electronico
    function validarCorreo() {

        const valor = correo.value.trim();

        const patronCorreo =
            /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

        if (valor !== "" && !patronCorreo.test(valor)) {

            correo.setCustomValidity(
                "Ingresa una dirección de correo electrónico válida."
            );

        } else {

            correo.setCustomValidity("");

        }

    }


    // validar cantidad estimada
    function validarCantidad() {

        const valor = cantidad.value.trim();
        const numero = Number(valor);

        if (
            valor === "" ||
            !Number.isSafeInteger(numero) ||
            numero <= 0
        ) {

            cantidad.setCustomValidity(
                "Ingresa una cantidad entera mayor que cero."
            );

        } else {

            cantidad.setCustomValidity("");

        }

    }


    ruc.addEventListener("input", validarRuc);
    correo.addEventListener("input", validarCorreo);
    cantidad.addEventListener("input", validarCantidad);


    // procesar formulario de demostracion
    formulario.addEventListener("submit", (evento) => {

        evento.preventDefault();

        validarRuc();
        validarCorreo();
        validarCantidad();

        if (!formulario.reportValidity()) {
            return;
        }

        mensaje.textContent =
            "Tu consulta se registró correctamente en esta demostración académica. No se enviaron datos a ningún servidor.";

        mensaje.classList.add("visible");

        formulario.reset();

        mensaje.focus();

    });

});
