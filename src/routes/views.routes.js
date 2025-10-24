import { Router } from 'express';
import Product from '../models/product.model.js';
import Cart from '../models/cart.model.js';

const router = Router();

// Vista principal de productos con paginación
router.get('/products', async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;

    // Construir filtro de búsqueda
    const filter = {};

    if (query) {
      if (query.includes('category:')) {
        filter.category = query.split(':')[1];
      } else if (query === 'available') {
        filter.status = true;
      } else if (query === 'unavailable') {
        filter.status = false;
      } else {
        filter.category = query;
      }
    }

    // Configurar opciones de paginación
    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      lean: true
    };

    // Configurar ordenamiento
    if (sort) {
      options.sort = { price: sort === 'asc' ? 1 : -1 };
    }

    // Ejecutar consulta
    const result = await Product.paginate(filter, options);

    // Construir links de paginación
    const buildLink = (pageNum) => {
      const params = new URLSearchParams();
      params.set('page', pageNum);
      if (limit) params.set('limit', limit);
      if (query) params.set('query', query);
      if (sort) params.set('sort', sort);
      return `/products?${params.toString()}`;
    };

    res.render('products', {
      title: 'Productos',
      products: result.docs,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      totalPages: result.totalPages,
      prevLink: result.hasPrevPage ? buildLink(result.prevPage) : null,
      nextLink: result.hasNextPage ? buildLink(result.nextPage) : null,
      query: query || '',
      sort: sort || '',
      limit
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error al cargar los productos',
      error: error.message
    });
  }
});

// Vista de detalle de producto
router.get('/products/:pid', async (req, res) => {
  try {
    const product = await Product.findById(req.params.pid).lean();

    if (!product) {
      return res.status(404).render('error', {
        message: 'Producto no encontrado'
      });
    }

    res.render('product-detail', {
      title: product.title,
      product
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error al cargar el producto',
      error: error.message
    });
  }
});

// Vista del carrito
router.get('/carts/:cid', async (req, res) => {
  try {
    const cart = await Cart.findById(req.params.cid).lean();

    if (!cart) {
      return res.status(404).render('error', {
        message: 'Carrito no encontrado'
      });
    }

    // Calcular total del carrito
    let total = 0;
    if (cart.products && cart.products.length > 0) {
      total = cart.products.reduce((sum, item) => {
        if (item.product && item.product.price) {
          return sum + (item.product.price * item.quantity);
        }
        return sum;
      }, 0);
    }

    res.render('cart', {
      title: 'Carrito de Compras',
      cartId: req.params.cid,
      products: cart.products,
      total: total.toFixed(2),
      hasProducts: cart.products && cart.products.length > 0
    });
  } catch (error) {
    res.status(500).render('error', {
      message: 'Error al cargar el carrito',
      error: error.message
    });
  }
});

// Ruta raíz redirige a productos
router.get('/', (req, res) => {
  res.redirect('/products');
});

export default router;
