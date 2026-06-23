const menu = [
    { 
        nombre: 'Bruschetta Clásica', 
        descripcion: 'Pan tostado con tomate y albahaca fresca', 
        precio: 4500, 
        categoria: 'Entrada',
        imagen: 'img/Bruschetta.png'
    },
    { 
        nombre: 'Tabla de Quesos', 
        descripcion: 'Selección de quesos importados con mermelada', 
        precio: 7800, 
        categoria: 'Entrada',
        imagen: 'img/TablaQuesos.png'
    },
    { 
        nombre: 'Lomo al Vino Tinto', 
        descripcion: 'Lomo de res en reducción de vino tinto', 
        precio: 15500, 
        categoria: 'Plato Fuerte',
        imagen: 'img/Lomo.png'
    },
    { 
        nombre: 'Pasta Carbonara', 
        descripcion: 'Pasta con tocino, huevo y queso parmesano', 
        precio: 10200, 
        categoria: 'Plato Fuerte',
        imagen: 'img/Pasta.png'
    },
    { 
        nombre: 'Salmón a la Plancha', 
        descripcion: 'Filete de salmón con vegetales al vapor', 
        precio: 13800, 
        categoria: 'Plato Fuerte',
        imagen: 'img/Salmon.png'
    },
    { 
        nombre: 'Tiramisú', 
        descripcion: 'Postre italiano con café y mascarpone', 
        precio: 5200, 
        categoria: 'Postre',
        imagen: 'img/Tiramisu.png'
    },
    { 
        nombre: 'Cheesecake de Maracuyá', 
        descripcion: 'Cheesecake cremoso con coulis de maracuyá', 
        precio: 4800, 
        categoria: 'Postre',
        imagen: 'img/Cheesecake.png'
    },
];

// Variables
let categoriaActual = 'todos';
let reservas = [];

// Muestra todas las tarjetas del menu
function renderMenu() {
    const contenedor = document.getElementById('contenedor-menu');
    contenedor.innerHTML = '';

    menu.forEach(plato => {
        const card = document.createElement('div');
        card.className = 'card-plato';

        // Imagen
        const imagen = document.createElement('img');
        imagen.src = plato.imagen;
        imagen.alt = plato.nombre;
        imagen.className = 'card-imagen';

        // Categoria
        const categoria = document.createElement('span');
        categoria.className = 'card-categoria';
        categoria.textContent = plato.categoria;

        // Título
        const titulo = document.createElement('h4');
        titulo.className = 'card-nombre';
        titulo.textContent = plato.nombre;

        // Descripcion
        const descripcion = document.createElement('p');
        descripcion.className = 'card-descripcion';
        descripcion.textContent = plato.descripcion;

        // Precio
        const precio = document.createElement('p');
        precio.className = 'card-precio';
        precio.textContent = '₡ ' + plato.precio.toLocaleString('es-CR');

        card.appendChild(imagen);
        card.appendChild(categoria);
        card.appendChild(titulo);
        card.appendChild(descripcion);
        card.appendChild(precio);

        contenedor.appendChild(card);
    });
}

// Filtra el menu por categoria y actualiza el boton activo
function filtrarCategoria(categoria) {
    categoriaActual = categoria;
    const contenedor = document.getElementById('contenedor-menu');
    contenedor.innerHTML = '';

    const platosFiltrados = menu.filter(plato => {
        if (categoria === 'todos') return true;
        return plato.categoria === categoria;
    });

    platosFiltrados.forEach(plato => {
        const card = document.createElement('div');
        card.className = 'card-plato';

        // Imagen
        const imagen = document.createElement('img');
        imagen.src = plato.imagen;
        imagen.alt = plato.nombre;
        imagen.className = 'card-imagen';

        // Categoria
        const categoriaTag = document.createElement('span');
        categoriaTag.className = 'card-categoria';
        categoriaTag.textContent = plato.categoria;

        // Título
        const titulo = document.createElement('h4');
        titulo.className = 'card-nombre';
        titulo.textContent = plato.nombre;

        // Descripcion
        const descripcion = document.createElement('p');
        descripcion.className = 'card-descripcion';
        descripcion.textContent = plato.descripcion;

        // Precio
        const precio = document.createElement('p');
        precio.className = 'card-precio';
        precio.textContent = '₡ ' + plato.precio.toLocaleString('es-CR');

        card.appendChild(imagen);
        card.appendChild(categoriaTag);
        card.appendChild(titulo);
        card.appendChild(descripcion);
        card.appendChild(precio);

        contenedor.appendChild(card);
    });

    const botones = document.querySelectorAll('.filtro-btn');
    botones.forEach(btn => {
        btn.classList.remove('activo');
        if (btn.dataset.categoria === categoria) {
            btn.classList.add('activo');
        }
    });
}

// Valida todos los campos del formulario y habilita o deshabilita el boton
function validarFormulario() {
    const nombre = document.getElementById('nombre');
    const email = document.getElementById('email');
    const fecha = document.getElementById('fecha');
    const hora = document.getElementById('hora');
    const personas = document.getElementById('personas');
    let esValido = true;

    const nombreRegex = /^[A-Za-záéíóúÁÉÍÓÚñÑ\s]{5,}$/;
    const errorNombre = document.getElementById('error-nombre');
    if (!nombreRegex.test(nombre.value)) {
        errorNombre.textContent = 'El nombre debe tener al menos 5 caracteres y solo letras.';
        nombre.classList.add('error-campo');
        esValido = false;
    } else {
        errorNombre.textContent = '';
        nombre.classList.remove('error-campo');
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const errorEmail = document.getElementById('error-email');
    if (!emailRegex.test(email.value)) {
        errorEmail.textContent = 'Ingrese un correo electrónico válido.';
        email.classList.add('error-campo');
        esValido = false;
    } else {
        errorEmail.textContent = '';
        email.classList.remove('error-campo');
    }

    const errorFecha = document.getElementById('error-fecha');
    if (fecha.value === '') {
        errorFecha.textContent = 'Seleccione una fecha.';
        fecha.classList.add('error-campo');
        esValido = false;
    } else {
        const hoy = new Date();
        hoy.setHours(0, 0, 0, 0);
        const fechaSeleccionada = new Date(fecha.value + 'T00:00:00');
        if (fechaSeleccionada < hoy) {
            errorFecha.textContent = 'La fecha no puede ser pasada.';
            fecha.classList.add('error-campo');
            esValido = false;
        } else {
            errorFecha.textContent = '';
            fecha.classList.remove('error-campo');
        }
    }

    const errorHora = document.getElementById('error-hora');
    if (hora.value === '') {
        errorHora.textContent = 'Seleccione una hora.';
        hora.classList.add('error-campo');
        esValido = false;
    } else {
        errorHora.textContent = '';
        hora.classList.remove('error-campo');
    }

    const errorPersonas = document.getElementById('error-personas');
    const numPersonas = parseInt(personas.value);
    if (isNaN(numPersonas) || numPersonas < 1 || numPersonas > 20) {
        errorPersonas.textContent = 'Ingrese un número entre 1 y 20.';
        personas.classList.add('error-campo');
        esValido = false;
    } else {
        errorPersonas.textContent = '';
        personas.classList.remove('error-campo');
    }

    const btnEnviar = document.getElementById('btn-enviar');
    btnEnviar.disabled = !esValido;

    return esValido;
}

// Agrega una nueva reserva a la tabla y actualiza el resumen
function agregarReserva() {
    const nombre = document.getElementById('nombre').value.trim();
    const email = document.getElementById('email').value.trim();
    const fecha = document.getElementById('fecha').value;
    const hora = document.getElementById('hora').value;
    const personas = parseInt(document.getElementById('personas').value);
    const comentarios = document.getElementById('comentarios').value.trim();

    const reserva = {
        nombre: nombre,
        email: email,
        fecha: fecha,
        hora: hora,
        personas: personas,
        comentarios: comentarios
    };

    reservas.push(reserva);

    const tbody = document.getElementById('cuerpo-tabla');
    const fila = document.createElement('tr');
    fila.className = 'fila-reserva';

    if (personas >= 6) {
        fila.classList.add('vip');
    }

    const tdNombre = document.createElement('td');
    tdNombre.textContent = nombre;

    const tdEmail = document.createElement('td');
    tdEmail.textContent = email;

    const [anio, mes, dia] = fecha.split('-');
    const tdFecha = document.createElement('td');
    tdFecha.textContent = dia + '/' + mes + '/' + anio;

    const tdHora = document.createElement('td');
    tdHora.textContent = hora;

    const tdPersonas = document.createElement('td');
    tdPersonas.textContent = personas;

    fila.appendChild(tdNombre);
    fila.appendChild(tdEmail);
    fila.appendChild(tdFecha);
    fila.appendChild(tdHora);
    fila.appendChild(tdPersonas);

    tbody.appendChild(fila);

    actualizarResumen();

    document.getElementById('form-reserva').reset();
    document.getElementById('btn-enviar').disabled = true;

    const inputs = document.querySelectorAll('#form-reserva input, #form-reserva select');
    inputs.forEach(input => {
        input.classList.remove('error-campo');
    });
}

// Actualiza el resumen de reservas
function actualizarResumen() {
    const totalReservas = reservas.length;
    document.getElementById('total-reservas').textContent = totalReservas;

    let totalPersonas = 0;
    reservas.forEach(reserva => {
        totalPersonas += reserva.personas;
    });
    document.getElementById('total-personas').textContent = totalPersonas;

    if (totalReservas === 0) {
        document.getElementById('mayor-reserva').textContent = 'Ninguna';
    } else {
        let mayor = reservas[0];
        reservas.forEach(reserva => {
            if (reserva.personas > mayor.personas) {
                mayor = reserva;
            }
        });
        document.getElementById('mayor-reserva').textContent =
            mayor.nombre + ' (' + mayor.personas + ' personas)';
    }
}

// Eventos cuando el DOM esta listo
document.addEventListener('DOMContentLoaded', function () {
    renderMenu();

    const botones = document.querySelectorAll('.filtro-btn');
    botones.forEach(btn => {
        btn.addEventListener('click', function () {
            const categoria = this.dataset.categoria;
            filtrarCategoria(categoria);
        });
    });

    const inputs = document.querySelectorAll('#form-reserva input, #form-reserva select');
    inputs.forEach(input => {
        input.addEventListener('input', validarFormulario);
        input.addEventListener('change', validarFormulario);
    });

    document.getElementById('form-reserva').addEventListener('submit', function (e) {
        e.preventDefault();
        if (validarFormulario()) {
            agregarReserva();
        }
    });

    validarFormulario();
});