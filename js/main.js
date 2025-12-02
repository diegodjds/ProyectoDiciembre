// js/main.js
document.addEventListener('DOMContentLoaded', () => {
  // actualizar contador si hay elemento
  if (document.getElementById('cart-count')) {
    actualizarContadorCarrito();
  }

  // mejorar UX: delegar botones "Agregar" que usen dataset (por si los añades dinámicamente)
  document.body.addEventListener('click', (e) => {
    if (e.target && e.target.matches('[data-add-to-cart]')) {
      const id = Number(e.target.dataset.addToCart);
      agregarAlCarrito(id);
      alert('Agregado al carrito');
    }
  });
});
