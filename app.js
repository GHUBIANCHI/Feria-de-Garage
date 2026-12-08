let productos = [];

async function cargarProductos() {

    const response = await fetch("productos.json");
    productos = await response.json();

    generarCategorias();
    mostrarProductos(productos);
}

function generarCategorias() {

    const categorias = [
        ...new Set(productos.map(p => p.categoria))
    ];

    const select = document.getElementById("filtroCategoria");

    categorias.forEach(categoria => {

        const option = document.createElement("option");

        option.value = categoria;
        option.textContent = categoria;

        select.appendChild(option);
    });
}

function mostrarProductos(lista) {

    const catalogo = document.getElementById("catalogo");

    catalogo.innerHTML = "";

    lista.forEach(producto => {

        catalogo.innerHTML += `

        <div class="producto">

            <img src="${producto.imagen}" alt="${producto.nombre}">

            <div class="contenido">

                <span class="categoria">
                    ${producto.categoria}
                </span>

                <h3>${producto.nombre}</h3>

                <p>${producto.descripcion}</p>

                <p class="precio">
                    $${producto.precio.toLocaleString('es-AR')}
                </p>

                <p class="${producto.estado.toLowerCase()}">
                    ${producto.estado}
                </p>

                ${
                    producto.estado === "Disponible"
                    ?
                    `<a
                        class="btn"
                        target="_blank"
                        href="https://wa.me/549294XXXXXXXX?text=Hola%20me%20interesa%20${encodeURIComponent(producto.nombre)}">
                        Consultar
                     </a>`
                    :
                    ""
                }

            </div>

        </div>

        `;
    });
}

function aplicarFiltros() {

    const categoria =
        document.getElementById("filtroCategoria").value;

    const estado =
        document.getElementById("filtroEstado").value;

    let resultado = productos;

    if (categoria !== "Todas") {

        resultado = resultado.filter(
            p => p.categoria === categoria
        );
    }

    if (estado !== "Todos") {

        resultado = resultado.filter(
            p => p.estado === estado
        );
    }

    mostrarProductos(resultado);
}


document
.getElementById("filtroCategoria")
.addEventListener("change", aplicarFiltros);

document
.getElementById("filtroEstado")
.addEventListener("change", aplicarFiltros);

cargarProductos();