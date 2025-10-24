# Proyecto Final - E-commerce con MongoDB

Proyecto final del curso con MongoDB, Express y Handlebars. Implementa un sistema de gestión de productos y carritos con paginación, filtros y ordenamiento.

## Características Implementadas

### API de Productos (`/api/products`)

- **GET /api/products**: Listado de productos con:
  - `limit` (opcional): Número de productos por página (default: 10)
  - `page` (opcional): Página a mostrar (default: 1)
  - `sort` (opcional): Ordenamiento por precio ('asc' o 'desc')
  - `query` (opcional): Filtro por categoría o disponibilidad

  **Ejemplo de respuesta:**
  ```json
  {
    "status": "success",
    "payload": [...],
    "totalPages": 5,
    "prevPage": 1,
    "nextPage": 3,
    "page": 2,
    "hasPrevPage": true,
    "hasNextPage": true,
    "prevLink": "http://localhost:8080/api/products?page=1",
    "nextLink": "http://localhost:8080/api/products?page=3"
  }
  ```

- **GET /api/products/:pid**: Obtener producto por ID
- **POST /api/products**: Crear nuevo producto
- **PUT /api/products/:pid**: Actualizar producto
- **DELETE /api/products/:pid**: Eliminar producto

### API de Carritos (`/api/carts`)

- **POST /api/carts**: Crear nuevo carrito
- **GET /api/carts/:cid**: Obtener carrito con productos populados
- **POST /api/carts/:cid/products/:pid**: Agregar producto al carrito
- **DELETE /api/carts/:cid/products/:pid**: Eliminar producto del carrito
- **PUT /api/carts/:cid**: Actualizar carrito completo con arreglo de productos
- **PUT /api/carts/:cid/products/:pid**: Actualizar cantidad de un producto
- **DELETE /api/carts/:cid**: Vaciar carrito (eliminar todos los productos)

### Vistas Web

- **/products**: Catálogo de productos con paginación y filtros
- **/products/:pid**: Vista detallada de un producto con opción de agregar al carrito
- **/carts/:cid**: Visualización del carrito con todos los productos

## Instalación

1. Clonar el repositorio (sin la carpeta node_modules)

2. Instalar dependencias:
```bash
npm install
```

3. Asegurarse de tener MongoDB corriendo localmente en el puerto 27017, o configurar la variable de entorno `MONGODB_URI`:
```bash
# Windows
set MONGODB_URI=mongodb://localhost:27017/ecommerce

# Linux/Mac
export MONGODB_URI=mongodb://localhost:27017/ecommerce
```

4. Iniciar el servidor:
```bash
npm start
```

Para desarrollo con auto-reinicio:
```bash
npm run dev
```

## Uso

El servidor estará disponible en: `http://localhost:8080`

### Probar la API con ejemplos

#### Crear productos de ejemplo:

```bash
# Producto 1
curl -X POST http://localhost:8080/api/products -H "Content-Type: application/json" -d "{\"title\":\"Laptop\",\"description\":\"Laptop gaming de alta gama\",\"code\":\"LAP001\",\"price\":1200,\"stock\":10,\"category\":\"electronics\",\"thumbnails\":[\"https://via.placeholder.com/300\"]}"

# Producto 2
curl -X POST http://localhost:8080/api/products -H "Content-Type: application/json" -d "{\"title\":\"Mouse\",\"description\":\"Mouse inalámbrico\",\"code\":\"MOU001\",\"price\":25,\"stock\":50,\"category\":\"electronics\",\"thumbnails\":[\"https://via.placeholder.com/300\"]}"

# Producto 3
curl -X POST http://localhost:8080/api/products -H "Content-Type: application/json" -d "{\"title\":\"Teclado\",\"description\":\"Teclado mecánico RGB\",\"code\":\"TEC001\",\"price\":80,\"stock\":30,\"category\":\"electronics\",\"thumbnails\":[\"https://via.placeholder.com/300\"]}"
```

#### Consultar productos con filtros:

```bash
# Página 1, 5 productos por página
curl "http://localhost:8080/api/products?limit=5&page=1"

# Ordenar por precio ascendente
curl "http://localhost:8080/api/products?sort=asc"

# Filtrar por categoría
curl "http://localhost:8080/api/products?query=electronics"

# Combinación de filtros
curl "http://localhost:8080/api/products?limit=10&page=1&sort=desc&query=electronics"
```

#### Crear y gestionar carrito:

```bash
# Crear carrito
curl -X POST http://localhost:8080/api/carts

# Agregar producto al carrito (reemplazar CID y PID con IDs reales)
curl -X POST http://localhost:8080/api/carts/CID/products/PID

# Actualizar cantidad de producto
curl -X PUT http://localhost:8080/api/carts/CID/products/PID -H "Content-Type: application/json" -d "{\"quantity\":5}"

# Eliminar producto del carrito
curl -X DELETE http://localhost:8080/api/carts/CID/products/PID

# Vaciar carrito
curl -X DELETE http://localhost:8080/api/carts/CID
```

## Estructura del Proyecto

```
├── src/
│   ├── models/
│   │   ├── product.model.js    # Modelo de Producto con paginación
│   │   └── cart.model.js       # Modelo de Carrito con populate
│   ├── routes/
│   │   ├── products.routes.js  # Rutas API de productos
│   │   ├── carts.routes.js     # Rutas API de carritos
│   │   └── views.routes.js     # Rutas para vistas web
│   ├── views/
│   │   ├── layouts/
│   │   │   └── main.handlebars
│   │   ├── products.handlebars      # Vista de catálogo
│   │   ├── product-detail.handlebars # Vista de detalle
│   │   ├── cart.handlebars          # Vista de carrito
│   │   └── error.handlebars
│   ├── public/
│   │   ├── css/
│   │   │   └── styles.css
│   │   └── js/
│   │       └── main.js          # Lógica del cliente
│   └── app.js                   # Configuración principal
├── package.json
├── .gitignore
└── README.md
```

## Tecnologías Utilizadas

- **Node.js** con ES Modules
- **Express.js**: Framework web
- **MongoDB**: Base de datos
- **Mongoose**: ODM con mongoose-paginate-v2 para paginación
- **Express-Handlebars**: Motor de plantillas
- **Vanilla JavaScript**: Interactividad en el cliente

## Funcionalidades Destacadas

✅ Paginación profesional con mongoose-paginate-v2
✅ Filtros por categoría y disponibilidad
✅ Ordenamiento ascendente/descendente por precio
✅ Populate automático de productos en carritos
✅ CRUD completo de productos y carritos
✅ Interfaz web responsive con Handlebars
✅ Gestión de carrito con localStorage
✅ Validaciones y manejo de errores

## Autor

Proyecto desarrollado como entrega final del curso.

## Licencia

ISC
