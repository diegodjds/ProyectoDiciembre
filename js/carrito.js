// js/carrito.js
const STORAGE_KEY = 'fashionwave_carrito_v1';

function obtenerCarrito() {
  const raw = localStorage.getItem(STORAGE_KEY);
  try {
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Error parseando carrito', e);
    return [];
  }
}

function guardarCarrito(c) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(c));
  actualizarContadorCarrito();
}

function agregarAlCarrito(id, cantidad = 1, talla = '') {
  const prod = productos.find(p => p.id === id);
  if (!prod) {
    console.error('Producto no encontrado', id);
    return;
  }

  const carrito = obtenerCarrito();
  // Intentamos encontrar producto igual (id + talla)
  const existing = carrito.find(i => i.id === id && (i.talla || '') === (talla || ''));
  if (existing) {
    existing.cantidad = Number(existing.cantidad) + Number(cantidad);
  } else {
    carrito.push({
      id: prod.id,
      nombre: prod.nombre,
      precio: prod.precio,
      cantidad: Number(cantidad),
      talla: talla || ''
    });
  }
  guardarCarrito(carrito);
}

function eliminarProducto(id, talla = '') {
  let carrito = obtenerCarrito();
  carrito = carrito.filter(i => !(i.id === id && (i.talla || '') === (talla || '')));
  guardarCarrito(carrito);
  // Si estás en la página carrito, recarga vista
  if (typeof renderCarrito === 'function') {
    renderCarrito();
  }
}

function actualizarCantidad(id, nuevaCantidad, talla = '') {
  nuevaCantidad = Number(nuevaCantidad);
  if (nuevaCantidad <= 0) return;
  const carrito = obtenerCarrito();
  const item = carrito.find(i => i.id === id && (i.talla || '') === (talla || ''));
  if (item) {
    item.cantidad = nuevaCantidad;
    guardarCarrito(carrito);
    if (typeof renderCarrito === 'function') renderCarrito();
  }
}

function calcularTotal() {
  const carrito = obtenerCarrito();
  return carrito.reduce((sum, it) => sum + (it.precio * it.cantidad), 0);
}

function actualizarContadorCarrito() {
  const el = document.getElementById('cart-count');
  if (!el) return;
  const cart = obtenerCarrito();
  const totalItems = cart.reduce((s, it) => s + it.cantidad, 0);
  el.textContent = totalItems;
}
