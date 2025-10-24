// Función para obtener o crear un carrito
async function getOrCreateCart() {
  let cartId = localStorage.getItem('cartId');

  if (!cartId) {
    try {
      const response = await fetch('/api/carts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      if (data.status === 'success') {
        cartId = data.payload._id;
        localStorage.setItem('cartId', cartId);
      }
    } catch (error) {
      console.error('Error al crear el carrito:', error);
      alert('Error al crear el carrito');
      return null;
    }
  }

  return cartId;
}

// Agregar producto al carrito desde la lista de productos
document.addEventListener('click', async (e) => {
  if (e.target.classList.contains('add-to-cart')) {
    const productId = e.target.dataset.productId;
    const cartId = await getOrCreateCart();

    if (!cartId) return;

    try {
      const response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();

      if (data.status === 'success') {
        alert('Producto agregado al carrito');
        // Opcional: mostrar link al carrito
        const viewCart = confirm('¿Deseas ver el carrito?');
        if (viewCart) {
          window.location.href = `/carts/${cartId}`;
        }
      } else {
        alert('Error al agregar producto: ' + data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al agregar producto al carrito');
    }
  }
});

// Agregar producto al carrito desde la página de detalle
document.addEventListener('click', async (e) => {
  if (e.target.classList.contains('add-to-cart-detail')) {
    const productId = e.target.dataset.productId;
    const quantity = parseInt(document.getElementById('quantity').value) || 1;
    const cartId = await getOrCreateCart();

    if (!cartId) return;

    try {
      // Agregar el producto la cantidad de veces especificada
      for (let i = 0; i < quantity; i++) {
        await fetch(`/api/carts/${cartId}/products/${productId}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          }
        });
      }

      alert(`${quantity} producto(s) agregado(s) al carrito`);
      const viewCart = confirm('¿Deseas ver el carrito?');
      if (viewCart) {
        window.location.href = `/carts/${cartId}`;
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al agregar producto al carrito');
    }
  }
});

// Eliminar producto del carrito
document.addEventListener('click', async (e) => {
  if (e.target.classList.contains('remove-from-cart')) {
    const cartId = e.target.dataset.cartId;
    const productId = e.target.dataset.productId;

    if (!confirm('¿Estás seguro de eliminar este producto del carrito?')) {
      return;
    }

    try {
      const response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.status === 'success') {
        alert('Producto eliminado del carrito');
        window.location.reload();
      } else {
        alert('Error al eliminar producto: ' + data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al eliminar producto del carrito');
    }
  }
});

// Vaciar carrito
document.addEventListener('click', async (e) => {
  if (e.target.classList.contains('clear-cart')) {
    const cartId = e.target.dataset.cartId;

    if (!confirm('¿Estás seguro de vaciar todo el carrito?')) {
      return;
    }

    try {
      const response = await fetch(`/api/carts/${cartId}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (data.status === 'success') {
        alert('Carrito vaciado exitosamente');
        window.location.reload();
      } else {
        alert('Error al vaciar carrito: ' + data.message);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('Error al vaciar el carrito');
    }
  }
});

// Incrementar cantidad
document.addEventListener('click', async (e) => {
  if (e.target.classList.contains('increase')) {
    const cartId = e.target.dataset.cartId;
    const productId = e.target.dataset.productId;
    const currentQuantity = parseInt(e.target.dataset.quantity);
    const newQuantity = currentQuantity + 1;

    await updateQuantity(cartId, productId, newQuantity);
  }
});

// Decrementar cantidad
document.addEventListener('click', async (e) => {
  if (e.target.classList.contains('decrease')) {
    const cartId = e.target.dataset.cartId;
    const productId = e.target.dataset.productId;
    const currentQuantity = parseInt(e.target.dataset.quantity);

    if (currentQuantity <= 1) {
      alert('La cantidad mínima es 1. Si deseas eliminar el producto, usa el botón Eliminar.');
      return;
    }

    const newQuantity = currentQuantity - 1;
    await updateQuantity(cartId, productId, newQuantity);
  }
});

// Función auxiliar para actualizar cantidad
async function updateQuantity(cartId, productId, quantity) {
  try {
    const response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ quantity })
    });

    const data = await response.json();

    if (data.status === 'success') {
      window.location.reload();
    } else {
      alert('Error al actualizar cantidad: ' + data.message);
    }
  } catch (error) {
    console.error('Error:', error);
    alert('Error al actualizar la cantidad');
  }
}

// Mostrar el ID del carrito en consola al cargar (para desarrollo)
window.addEventListener('DOMContentLoaded', async () => {
  const cartId = await getOrCreateCart();
  if (cartId) {
    console.log('Cart ID:', cartId);
  }
});
