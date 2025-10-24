import { Router } from 'express';
import Product from '../models/product.model.js';

const router = Router();

// GET /api/products - Obtener productos con paginación, filtros y ordenamiento
router.get('/', async (req, res) => {
  try {
    // Obtener parámetros de query
    const { limit = 10, page = 1, sort, query } = req.query;

    // Construir filtro de búsqueda
    const filter = {};

    if (query) {
      // Si query viene como categoría
      if (query.includes('category:')) {
        filter.category = query.split(':')[1];
      }
      // Si query es para disponibilidad (status)
      else if (query === 'available') {
        filter.status = true;
      } else if (query === 'unavailable') {
        filter.status = false;
      }
      // Búsqueda general por categoría
      else {
        filter.category = query;
      }
    }

    // Configurar opciones de paginación
    const options = {
      page: parseInt(page),
      limit: parseInt(limit),
      lean: true
    };

    // Configurar ordenamiento por precio si se especifica
    if (sort) {
      options.sort = { price: sort === 'asc' ? 1 : -1 };
    }

    // Ejecutar consulta con paginación
    const result = await Product.paginate(filter, options);

    // Construir URL base para links de paginación
    const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}`;
    const queryParams = new URLSearchParams();

    if (limit) queryParams.set('limit', limit);
    if (query) queryParams.set('query', query);
    if (sort) queryParams.set('sort', sort);

    // Construir respuesta según formato requerido
    const response = {
      status: 'success',
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage
        ? `${baseUrl}?${queryParams.toString()}&page=${result.prevPage}`
        : null,
      nextLink: result.hasNextPage
        ? `${baseUrl}?${queryParams.toString()}&page=${result.nextPage}`
        : null
    };

    res.json(response);
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// GET /api/products/:pid - Obtener producto por ID
router.get('/:pid', async (req, res) => {
  try {
    const product = await Product.findById(req.params.pid);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    res.json({
      status: 'success',
      payload: product
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// POST /api/products - Crear nuevo producto
router.post('/', async (req, res) => {
  try {
    const product = new Product(req.body);
    await product.save();

    res.status(201).json({
      status: 'success',
      payload: product
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// PUT /api/products/:pid - Actualizar producto
router.put('/:pid', async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(
      req.params.pid,
      req.body,
      { new: true, runValidators: true }
    );

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    res.json({
      status: 'success',
      payload: product
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

// DELETE /api/products/:pid - Eliminar producto
router.delete('/:pid', async (req, res) => {
  try {
    const product = await Product.findByIdAndDelete(req.params.pid);

    if (!product) {
      return res.status(404).json({
        status: 'error',
        message: 'Producto no encontrado'
      });
    }

    res.json({
      status: 'success',
      message: 'Producto eliminado exitosamente'
    });
  } catch (error) {
    res.status(500).json({
      status: 'error',
      message: error.message
    });
  }
});

export default router;
