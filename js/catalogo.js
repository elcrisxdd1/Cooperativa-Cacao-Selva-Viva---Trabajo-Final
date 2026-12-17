document.addEventListener("DOMContentLoaded", async () => {

    const contenedor = document.getElementById("productosGrid");
    const botonesFiltro = document.querySelectorAll(".filter-btn");
    const contador = document.getElementById("contador-productos");
    const mensaje = document.getElementById("mensaje-catalogo");

    if (!contenedor || !contador || !mensaje || botonesFiltro.length === 0) {
        return;
    }

    let productos = [];
    let categoriaActual = "todos";


    // cargar productos desde json
    async function cargarProductos() {

        try {

            const respuesta = await fetch("data/productos.json");

            if (!respuesta.ok) {
                throw new Error("No se pudo cargar el catálogo.");
            }

            const datos = await respuesta.json();

            if (!Array.isArray(datos.productos)) {
                throw new Error("El formato del catálogo no es válido.");
            }

            productos = datos.productos;

            mensaje.textContent = "";

            mostrarProductos();

        } catch (error) {

            console.error("Error al cargar productos:", error);

            mensaje.textContent =
                "No se pudo cargar el catálogo. Comprueba el archivo productos.json y utiliza Live Server.";

            contador.textContent = "Catálogo no disponible";

        }

    }


    // crear una tarjeta de producto
    function crearTarjeta(producto) {

        const columna = document.createElement("div");
        columna.className = "col-sm-6 col-lg-4";

        const tarjeta = document.createElement("article");
        tarjeta.className = "catalog-product-card";

        const imagenContenedor = document.createElement("div");
        imagenContenedor.className = "catalog-product-image";

        const imagen = document.createElement("img");
        imagen.src = producto.imagen;
        imagen.alt = producto.nombre;
        imagen.loading = "lazy";

        const marcadorImagen = document.createElement("span");
        marcadorImagen.className = "catalog-image-placeholder";
        marcadorImagen.textContent = "Fotografía pendiente";

        imagen.addEventListener("error", () => {
            imagen.remove();
            marcadorImagen.classList.add("visible");
        });

        imagenContenedor.append(imagen, marcadorImagen);


        const contenido = document.createElement("div");
        contenido.className = "catalog-product-content";

        const categoria = document.createElement("span");
        categoria.className = "catalog-product-category";
        categoria.textContent = producto.categoriaNombre;

        const nombre = document.createElement("h3");
        nombre.textContent = producto.nombre;

        const presentacion = document.createElement("span");
        presentacion.className = "catalog-presentation";
        presentacion.textContent = producto.presentacion;

        const descripcion = document.createElement("p");
        descripcion.className = "catalog-product-description";
        descripcion.textContent = producto.descripcion;

        const pie = document.createElement("div");
        pie.className = "catalog-product-footer";

        const precio = document.createElement("strong");
        precio.className = "catalog-product-price";
        precio.textContent = `S/ ${Number(producto.precio).toFixed(2)}`;

        const etiqueta = document.createElement("span");
        etiqueta.className = "catalog-product-tag";
        etiqueta.textContent = "Producto";

        pie.append(precio, etiqueta);

        contenido.append(
            categoria,
            nombre,
            presentacion,
            descripcion,
            pie
        );

        tarjeta.append(imagenContenedor, contenido);
        columna.appendChild(tarjeta);

        return columna;

    }


    // mostrar productos segun la categoria
    function mostrarProductos() {

        contenedor.replaceChildren();

        const productosFiltrados = categoriaActual === "todos"
            ? productos
            : productos.filter(producto => producto.categoria === categoriaActual);

        productosFiltrados.forEach(producto => {

            const tarjeta = crearTarjeta(producto);

            contenedor.appendChild(tarjeta);

        });

        contador.textContent =
            `${productosFiltrados.length} productos encontrados`;

        if (productosFiltrados.length === 0) {

            mensaje.textContent = "No hay productos en esta categoría.";

        } else {

            mensaje.textContent = "";

        }

    }


    // cambiar categoria
    botonesFiltro.forEach(boton => {

        boton.addEventListener("click", () => {

            categoriaActual = boton.dataset.categoria;

            botonesFiltro.forEach(elemento => {

                const seleccionado = elemento === boton;

                elemento.classList.toggle("active", seleccionado);

                elemento.setAttribute(
                    "aria-pressed",
                    seleccionado ? "true" : "false"
                );

            });

            mostrarProductos();

        });

    });


    // iniciar catalogo
    await cargarProductos();

});
