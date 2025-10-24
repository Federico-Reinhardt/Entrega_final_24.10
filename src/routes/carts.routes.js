import { Router } from 'express';
import Cart from '../models/cart.model.js';
import Product from '../models/product.model.js';

const router = Router();

// POST /api/carts - Crear nuevo carrito
router.post('/', async (req, res) => {
  try {
    const cart = new Cart({ products: [] });
    await cart.save();

    res.status(201).json({
      status: 'success',
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET /api/carts/:cid - Obtener carrito por ID con productos populados
router.get('/:cid', async (req, res) => {
  try {
    const cart = await Cart.findById(req.params.cid);

    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    res.json({
      status: 'success',
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// POST /api/carts/:cid/products/:pid - Agregar producto al carrito
router.post('/:cid/products/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;

    // Verificar que el producto existe
    const product = await Product.findById(pid);
    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    // Buscar el carrito
    const cart = await Cart.findById(cid);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    // Verificar si el producto ya está en el carrito
    const productIndex = cart.products.findIndex(
      p => p.product.toString() === pid
    );

    if (productIndex !== -1) {
      // Si existe, incrementar cantidad
      cart.products[productIndex].quantity += 1;
    } else {
      // Si no existe, agregar nuevo producto
      cart.products.push({
        product: pid,
        quantity: 1
      });
    }

    await cart.save();

    // Recargar el carrito con populate
    const updatedCart = await Cart.findById(cid);

    res.json({
      status: 'success',
      payload: updatedCart
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// DELETE /api/carts/:cid/products/:pid - Eliminar producto del carrito
router.delete('/:cid/products/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;

    const cart = await Cart.findById(cid);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    // Filtrar los productos, eliminando el que coincide con pid
    cart.products = cart.products.filter(
      p => p.product.toString() !== pid
    );

    await cart.save();

    // Recargar el carrito con populate
    const updatedCart = await Cart.findById(cid);

    res.json({
      status: 'success',
      message: 'Producto eliminado del carrito',
      payload: updatedCart
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// PUT /api/carts/:cid - Actualizar carrito completo con arreglo de productos
router.put('/:cid', async (req, res) => {
  try {
    const { cid } = req.params;
    const { products } = req.body;

    // Validar que products sea un arreglo
    if (!Array.isArray(products)) {
      return res.status(400).json({
        status: 'error',
        message: 'Se requiere un arreglo de productos'
      });
    }

    // Validar que todos los productos existan
    for (const item of products) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({
          status: 'error',
          message: `Producto con ID ${item.product} no encontrado`
        });
      }
    }

    // Actualizar el carrito
    const cart = await Cart.findByIdAndUpdate(
      cid,
      { products },
      { new: true, runValidators: true }
    );

    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    res.json({
      status: 'success',
      message: 'Carrito actualizado exitosamente',
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// PUT /api/carts/:cid/products/:pid - Actualizar cantidad de producto en carrito
router.put('/:cid/products/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    // Validar que quantity sea un número positivo
    if (!quantity || quantity < 1) {
      return res.status(400).json({
        status: 'error',
        message: 'La cantidad debe ser un número mayor a 0'
      });
    }

    const cart = await Cart.findById(cid);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    // Buscar el producto en el carrito
    const productIndex = cart.products.findIndex(
      p => p.product.toString() === pid
    );

    if (productIndex === -1) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado en el carrito'
      });
    }

    // Actualizar la cantidad
    cart.products[productIndex].quantity = quantity;
    await cart.save();

    // Recargar el carrito con populate
    const updatedCart = await Cart.findById(cid);

    res.json({
      status: 'success',
      message: 'Cantidad actualizada exitosamente',
      payload: updatedCart
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// DELETE /api/carts/:cid - Eliminar todos los productos del carrito
router.delete('/:cid', async (req, res) => {
  try {
    const { cid } = req.params;

    const cart = await Cart.findById(cid);
    if (!cart) {
      return res.status(404).json({
        status: 'error',
        message: 'Carrito no encontrado'
      });
    }

    // Vaciar el arreglo de productos
    cart.products = [];
    await cart.save();

    res.json({
      status: 'success',
      message: 'Todos los productos fueron eliminados del carrito',
      payload: cart
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

export default router;
