// Estado global de la reserva actual
let reservaActual = {
    pelicula: "",
    cine: "",
    horario: "",
    cliente: "",
    precio: 20000
};

// Referencias principales del DOM
const contenedorPelis = document.getElementById('contenedor-peliculas');

const secciones = [
    'seccion-cartelera',
    'seccion-reserva',
    'seccion-pago',
    'seccion-factura'
];

/**
 * Inicializa la cartelera de películas
 * generando dinámicamente las tarjetas.
 */
function init() {

    peliculas.forEach(peli => {

        const card = document.createElement('div');

        card.className = 'pelicula-card';

        card.innerHTML = `
            <img src="${peli.img}" alt="${peli.titulo}">
            <h3>${peli.titulo}</h3>
        `;

        // Evento de selección de película
        card.onclick = () => abrirReserva(peli);

        contenedorPelis.appendChild(card);
    });
}

/**
 * Controla la navegación entre secciones
 * ocultando las demás vistas.
 */
function cambiarSeccion(idSeccion) {

    secciones.forEach(s => {
        document.getElementById(s).classList.add('hidden');
    });

    document.getElementById(idSeccion).classList.remove('hidden');
}

/**
 * Carga los datos de la película seleccionada
 * y muestra los cines disponibles.
 */
function abrirReserva(peli) {

    reservaActual.pelicula = peli.titulo;

    document.getElementById('titulo-peli-reserva').innerText = peli.titulo;

    const divCines = document.getElementById('opciones-cine');
    const divHorarios = document.getElementById('opciones-horarios');

    divCines.innerHTML = '<h3>Seleccioná un Cine:</h3>';

    // Limpieza de horarios anteriores
    divHorarios.innerHTML = '';

    peli.cines.forEach(cine => {

        const btn = document.createElement('button');

        btn.innerText = `${cine.nombre} (${cine.localidad})`;

        btn.onclick = () => {

            reservaActual.cine = cine.nombre;

            mostrarHorarios(cine.horarios);
        };

        divCines.appendChild(btn);
    });

    cambiarSeccion('seccion-reserva');
}

/**
 * Genera los horarios disponibles
 * para el cine seleccionado.
 */
function mostrarHorarios(horarios) {

    const divHorarios = document.getElementById('opciones-horarios');

    divHorarios.innerHTML = '<h3>Horarios disponibles:</h3>';

    horarios.forEach(h => {

        const btn = document.createElement('button');

        btn.className = 'btn-principal';

        btn.innerText = h;

        btn.onclick = () => {

            reservaActual.horario = h;

            cambiarSeccion('seccion-pago');
        };

        divHorarios.appendChild(btn);
    });
}

/**
 * Manejo del formulario de pago.
 * Evita el refresco automático del navegador.
 */
document.getElementById('form-pago').onsubmit = (e) => {

    e.preventDefault();

    reservaActual.cliente =
        document.getElementById('nombre-cliente').value;

    generarFactura();
};

/**
 * Genera dinámicamente el ticket final
 * con la información de la reserva.
 */
function generarFactura() {

    const ticketDiv = document.getElementById('ticket-final');

    // Generación aleatoria de número de ticket
    const nroTicket =
        Math.floor(Math.random() * 900000) + 100000;

    // Fecha actual del sistema
    const fecha = new Date().toLocaleDateString();

    ticketDiv.innerHTML = `
        <div class="ticket">

            <h1>CineMax</h1>

            <span class="subtitulo-ticket">
                ENTRADA GENERAL
            </span>

            <div class="qr-placeholder">
                [ CÓDIGO QR ]
            </div>

            <p>
                <strong>Película</strong>
                <br>
                ${reservaActual.pelicula}
            </p>

            <p>
                <strong>Cine / Localidad</strong>
                <br>
                ${reservaActual.cine}
            </p>

            <div style="display: flex; justify-content: space-between;">

                <p>
                    <strong>Fecha</strong>
                    <br>
                    ${fecha}
                </p>

                <p>
                    <strong>Horario</strong>
                    <br>
                    ${reservaActual.horario}
                </p>

            </div>

            <p>
                <strong>Cliente</strong>
                <br>
                ${reservaActual.cliente}
            </p>

            <hr>

            <h3>
                TOTAL: $${reservaActual.precio}
            </h3>

            <div class="barcode"></div>

            <p
                class="centrado"
                style="font-size: 0.8rem; margin-top: 5px;"
            >
                #${nroTicket}
            </p>

            <button
                class="btn-principal"
                onclick="location.reload()"
            >
                COMPRAR OTRA ENTRADA
            </button>

        </div>
    `;

    cambiarSeccion('seccion-factura');
}

// Inicialización de la aplicación
init();