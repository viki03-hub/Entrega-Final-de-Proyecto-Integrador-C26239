const API_URL = 'https://fakestoreapi.com/products?limit=8';
const STORAGE_KEY = 'novashop_carrito_v1';

let productosCatalogo = [];
let carrito = cargarCarrito();

const listaProductosEl = document.getElementById('lista-productos');
const estadoProductosEl = document.getElementById('estado-productos');
const contadorCarritoEl = document.getElementById('contador-carrito');
const itemsCarritoEl = document.getElementById('items-carrito');
const totalCarritoEl = document.getElementById('total-carrito');
const panelCarritoEl = document.getElementById('panel-carrito');
const btnToggleCarrito = document.getElementById('btn-toggle-carrito');
const btnCerrarCarrito = document.getElementById('btn-cerrar-carrito');
const btnSimularCompra = document.getElementById('btn-simular-compra');
const btnVaciarCarrito = document.getElementById('btn-vaciar-carrito');
const mensajeCompraEl = document.getElementById('mensaje-compra');
const formContacto = document.getElementById('form-contacto');
const estadoFormularioEl = document.getElementById('estado-formulario');

function cargarCarrito() {
  try {
    const guardado = localStorage.getItem(STORAGE_KEY);
    return guardado ? JSON.parse(guardado) : [];
  } catch {
    return [];
  }
}

function guardarCarrito() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(carrito));
}

async function obtenerProductos() {
  try {
    const respuesta = await fetch(API_URL);
    if (!respuesta.ok) {
      throw new Error('No se pudo obtener el catálogo');
    }
    productosCatalogo = await respuesta.json();
    estadoProductosEl.textContent = '';
    renderizarProductos(productosCatalogo);
  } catch (error) {
    estadoProductosEl.textContent = 'Hubo un problema al cargar los productos. Intenta recargar la página.';
    console.error(error);
  }
}

function renderizarProductos(productos) {
  listaProductosEl.innerHTML = '';

  productos.forEach((producto) => {
    const card = document.createElement('article');
    card.className = 'producto-card';

    card.innerHTML = `
      <div>
        <img src="${producto.image}" alt="${producto.title}" loading="lazy" />
        <h3 class="producto-titulo">${producto.title}</h3>
        <p class="producto-precio">$${Number(producto.price).toFixed(2)}</p>
      </div>
      <button type="button" class="btn btn-dark w-100 btn-agregar" data-id="${producto.id}">
        Agregar al carrito
      </button>
    `;

    listaProductosEl.appendChild(card);
  });
}

function agregarAlCarrito(idProducto) {
  const producto = productosCatalogo.find((item) => item.id === Number(idProducto));
  if (!producto) return;

  const existente = carrito.find((item) => item.id === producto.id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    carrito.push({
      id: producto.id,
      title: producto.title,
      price: Number(producto.price),
      cantidad: 1,
    });
  }

  mensajeCompraEl.textContent = '';
  guardarCarrito();
  renderizarCarrito();
}

function cambiarCantidad(idProducto, delta) {
  const item = carrito.find((prod) => prod.id === Number(idProducto));
  if (!item) return;

  item.cantidad += delta;
  if (item.cantidad <= 0) {
    carrito = carrito.filter((prod) => prod.id !== Number(idProducto));
  }

  guardarCarrito();
  renderizarCarrito();
}

function eliminarProducto(idProducto) {
  carrito = carrito.filter((prod) => prod.id !== Number(idProducto));
  guardarCarrito();
  renderizarCarrito();
}

function renderizarCarrito() {
  const totalUnidades = carrito.reduce((acc, item) => acc + item.cantidad, 0);
  const totalMonto = carrito.reduce((acc, item) => acc + item.price * item.cantidad, 0);

  contadorCarritoEl.textContent = totalUnidades;
  totalCarritoEl.textContent = totalMonto.toFixed(2);

  if (carrito.length === 0) {
    itemsCarritoEl.innerHTML = '<p class="text-muted mb-0">Tu carrito está vacío.</p>';
    return;
  }

  itemsCarritoEl.innerHTML = carrito
    .map(
      (item) => `
      <div class="d-flex justify-content-between align-items-center gap-2 py-2 border-bottom">
        <div class="flex-grow-1">
          <p class="fw-semibold mb-1 small">${item.title}</p>
          <p class="text-muted small mb-0">
            $${item.price.toFixed(2)} x ${item.cantidad} = <strong>$${(item.price * item.cantidad).toFixed(2)}</strong>
          </p>
        </div>
        <div class="d-flex align-items-center gap-1">
          <button type="button" class="btn btn-sm btn-outline-secondary btn-restar" data-id="${item.id}" aria-label="Restar unidad de ${item.title}">-</button>
          <span class="px-1 small">${item.cantidad}</span>
          <button type="button" class="btn btn-sm btn-outline-secondary btn-sumar" data-id="${item.id}" aria-label="Sumar unidad de ${item.title}">+</button>
          <button type="button" class="btn btn-sm btn-outline-danger btn-eliminar" data-id="${item.id}" aria-label="Eliminar ${item.title}">×</button>
        </div>
      </div>
    `
    )
    .join('');
}

function validarFormularioContacto(nombre, email, mensaje) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!nombre.trim()) {
    return 'Por favor, ingresa tu nombre.';
  }
  if (!emailRegex.test(email.trim())) {
    return 'Por favor, ingresa un correo electrónico válido.';
  }
  if (!mensaje.trim()) {
    return 'Por favor, escribe un mensaje.';
  }
  return '';
}

listaProductosEl.addEventListener('click', (e) => {
  const boton = e.target.closest('.btn-agregar');
  if (boton) {
    agregarAlCarrito(boton.dataset.id);
  }
});

itemsCarritoEl.addEventListener('click', (e) => {
  const btnSumar = e.target.closest('.btn-sumar');
  const btnRestar = e.target.closest('.btn-restar');
  const btnEliminar = e.target.closest('.btn-eliminar');

  if (btnSumar) cambiarCantidad(btnSumar.dataset.id, 1);
  if (btnRestar) cambiarCantidad(btnRestar.dataset.id, -1);
  if (btnEliminar) eliminarProducto(btnEliminar.dataset.id);
});

btnToggleCarrito.addEventListener('click', () => {
  const estaOculto = panelCarritoEl.classList.contains('d-none');
  panelCarritoEl.classList.toggle('d-none', !estaOculto);
  btnToggleCarrito.setAttribute('aria-expanded', String(estaOculto));
});

btnCerrarCarrito.addEventListener('click', () => {
  panelCarritoEl.classList.add('d-none');
  btnToggleCarrito.setAttribute('aria-expanded', 'false');
});

btnVaciarCarrito.addEventListener('click', () => {
  carrito = [];
  guardarCarrito();
  renderizarCarrito();
});

btnSimularCompra.addEventListener('click', () => {
  if (carrito.length === 0) {
    mensajeCompraEl.textContent = 'Agrega al menos un producto antes de simular la compra.';
    return;
  }
  carrito = [];
  guardarCarrito();
  renderizarCarrito();
  mensajeCompraEl.textContent = '¡Compra simulada con éxito! Gracias por tu pedido.';
});

formContacto.addEventListener('submit', async (e) => {
  e.preventDefault();
  const nombre = document.getElementById('nombre').value;
  const email = document.getElementById('email').value;
  const mensaje = document.getElementById('mensaje').value;

  const errorValidacion = validarFormularioContacto(nombre, email, mensaje);
  if (errorValidacion) {
    estadoFormularioEl.className = 'mt-2 text-danger fw-semibold';
    estadoFormularioEl.textContent = errorValidacion;
    return;
  }

  try {
    const datos = new FormData(formContacto);
    const resp = await fetch(formContacto.action, {
      method: 'POST',
      body: datos,
      headers: { Accept: 'application/json' },
    });

    if (resp.ok) {
      formContacto.reset();
      estadoFormularioEl.className = 'mt-2 text-success fw-semibold';
      estadoFormularioEl.textContent = 'Mensaje enviado correctamente.';
    } else {
      throw new Error('Error en el envío');
    }
  } catch {
    estadoFormularioEl.className = 'mt-2 text-danger fw-semibold';
    estadoFormularioEl.textContent = 'No se pudo enviar el formulario. Verifica tu endpoint de Formspree.';
  }
});

renderizarCarrito();
obtenerProductos();
