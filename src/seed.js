import mongoose from 'mongoose';
import Product from './models/product.model.js';
import Cart from './models/cart.model.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce';

const sampleProducts = [
  {
    title: 'Laptop Gaming ROG',
    description: 'Laptop de alta gama para gaming con procesador Intel i9 y RTX 4080',
    code: 'LAP001',
    price: 2500,
    stock: 15,
    category: 'electronics',
    thumbnails: ['https://via.placeholder.com/400x300/FF5733/FFFFFF?text=Laptop+Gaming']
  },
  {
    title: 'Mouse Logitech G502',
    description: 'Mouse gaming con sensor HERO 25K y 11 botones programables',
    code: 'MOU001',
    price: 79.99,
    stock: 50,
    category: 'electronics',
    thumbnails: ['https://via.placeholder.com/400x300/3498DB/FFFFFF?text=Mouse+Gaming']
  },
  {
    title: 'Teclado Mecánico RGB',
    description: 'Teclado mecánico con switches Cherry MX Red y retroiluminación RGB',
    code: 'TEC001',
    price: 149.99,
    stock: 30,
    category: 'electronics',
    thumbnails: ['https://via.placeholder.com/400x300/9B59B6/FFFFFF?text=Teclado']
  },
  {
    title: 'Monitor 27" 4K',
    description: 'Monitor gaming 4K de 27 pulgadas con 144Hz y HDR',
    code: 'MON001',
    price: 499.99,
    stock: 20,
    category: 'electronics',
    thumbnails: ['https://via.placeholder.com/400x300/E74C3C/FFFFFF?text=Monitor+4K']
  },
  {
    title: 'Auriculares HyperX Cloud',
    description: 'Auriculares gaming con micrófono desmontable y sonido 7.1',
    code: 'AUR001',
    price: 89.99,
    stock: 45,
    category: 'electronics',
    thumbnails: ['https://via.placeholder.com/400x300/1ABC9C/FFFFFF?text=Auriculares']
  },
  {
    title: 'Webcam Logitech C920',
    description: 'Webcam Full HD 1080p con enfoque automático',
    code: 'WEB001',
    price: 69.99,
    stock: 35,
    category: 'electronics',
    thumbnails: ['https://via.placeholder.com/400x300/F39C12/FFFFFF?text=Webcam']
  },
  {
    title: 'SSD Samsung 1TB',
    description: 'Disco SSD NVMe M.2 de 1TB con velocidades de hasta 7000 MB/s',
    code: 'SSD001',
    price: 129.99,
    stock: 60,
    category: 'storage',
    thumbnails: ['https://via.placeholder.com/400x300/34495E/FFFFFF?text=SSD']
  },
  {
    title: 'RAM Corsair 32GB',
    description: 'Memoria RAM DDR4 3200MHz 32GB (2x16GB) RGB',
    code: 'RAM001',
    price: 149.99,
    stock: 40,
    category: 'components',
    thumbnails: ['https://via.placeholder.com/400x300/2ECC71/FFFFFF?text=RAM']
  },
  {
    title: 'Silla Gaming DXRacer',
    description: 'Silla ergonómica para gaming con soporte lumbar y reposabrazos ajustables',
    code: 'SIL001',
    price: 349.99,
    stock: 25,
    category: 'furniture',
    thumbnails: ['https://via.placeholder.com/400x300/E67E22/FFFFFF?text=Silla+Gaming']
  },
  {
    title: 'Escritorio Gaming',
    description: 'Escritorio para gaming con gestión de cables y soporte para monitor',
    code: 'ESC001',
    price: 299.99,
    stock: 15,
    category: 'furniture',
    thumbnails: ['https://via.placeholder.com/400x300/95A5A6/FFFFFF?text=Escritorio']
  },
  {
    title: 'Micrófono Blue Yeti',
    description: 'Micrófono USB profesional con cuatro patrones de captación',
    code: 'MIC001',
    price: 129.99,
    stock: 30,
    category: 'electronics',
    thumbnails: ['https://via.placeholder.com/400x300/3498DB/FFFFFF?text=Microfono']
  },
  {
    title: 'Alfombrilla RGB XXL',
    description: 'Alfombrilla de escritorio XXL con iluminación RGB',
    code: 'ALF001',
    price: 39.99,
    stock: 100,
    category: 'accessories',
    thumbnails: ['https://via.placeholder.com/400x300/8E44AD/FFFFFF?text=Alfombrilla']
  },
  {
    title: 'Hub USB 3.0',
    description: 'Hub USB 3.0 de 7 puertos con alimentación externa',
    code: 'HUB001',
    price: 29.99,
    stock: 80,
    category: 'accessories',
    thumbnails: ['https://via.placeholder.com/400x300/16A085/FFFFFF?text=Hub+USB']
  },
  {
    title: 'Cable HDMI 2.1',
    description: 'Cable HDMI 2.1 de 2 metros compatible con 4K@120Hz',
    code: 'CAB001',
    price: 19.99,
    stock: 150,
    category: 'accessories',
    thumbnails: ['https://via.placeholder.com/400x300/C0392B/FFFFFF?text=Cable+HDMI']
  },
  {
    title: 'Soporte para Monitor',
    description: 'Brazo articulado para monitor con capacidad de hasta 32"',
    code: 'SOP001',
    price: 79.99,
    stock: 45,
    category: 'accessories',
    thumbnails: ['https://via.placeholder.com/400x300/2C3E50/FFFFFF?text=Soporte']
  },
  {
    title: 'Tarjeta Gráfica RTX 4070',
    description: 'GPU NVIDIA RTX 4070 con 12GB GDDR6X',
    code: 'GPU001',
    price: 599.99,
    stock: 10,
    category: 'components',
    status: false, // No disponible
    thumbnails: ['https://via.placeholder.com/400x300/E74C3C/FFFFFF?text=RTX+4070']
  },
  {
    title: 'Fuente de Poder 850W',
    description: 'Fuente de poder modular 850W 80+ Gold',
    code: 'PSU001',
    price: 129.99,
    stock: 35,
    category: 'components',
    thumbnails: ['https://via.placeholder.com/400x300/7F8C8D/FFFFFF?text=PSU']
  },
  {
    title: 'Gabinete NZXT H510',
    description: 'Gabinete mid-tower con panel de vidrio templado',
    code: 'GAB001',
    price: 99.99,
    stock: 20,
    category: 'components',
    thumbnails: ['https://via.placeholder.com/400x300/2980B9/FFFFFF?text=Gabinete']
  },
  {
    title: 'Cooler CPU Líquido',
    description: 'Sistema de refrigeración líquida AIO de 240mm',
    code: 'COO001',
    price: 119.99,
    stock: 25,
    category: 'components',
    thumbnails: ['https://via.placeholder.com/400x300/1ABC9C/FFFFFF?text=Cooler']
  },
  {
    title: 'Control Xbox Wireless',
    description: 'Control inalámbrico para Xbox y PC con bluetooth',
    code: 'CTR001',
    price: 59.99,
    stock: 70,
    category: 'electronics',
    thumbnails: ['https://via.placeholder.com/400x300/27AE60/FFFFFF?text=Control+Xbox']
  }
];

async function seedDatabase() {
  try {
    console.log('Conectando a MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Conectado a MongoDB');

    // Limpiar base de datos
    console.log('\nLimpiando base de datos...');
    await Product.deleteMany({});
    await Cart.deleteMany({});
    console.log('✅ Base de datos limpia');

    // Insertar productos
    console.log('\nInsertando productos de ejemplo...');
    const products = await Product.insertMany(sampleProducts);
    console.log(`✅ ${products.length} productos insertados`);

    // Crear un carrito de ejemplo
    console.log('\nCreando carrito de ejemplo...');
    const cart = new Cart({
      products: [
        { product: products[0]._id, quantity: 1 },
        { product: products[1]._id, quantity: 2 },
        { product: products[4]._id, quantity: 1 }
      ]
    });
    await cart.save();
    console.log(`✅ Carrito creado con ID: ${cart._id}`);

    console.log('\n🎉 Base de datos poblada exitosamente!');
    console.log(`\n📦 Puedes ver los productos en: http://localhost:8080/products`);
    console.log(`🛒 Carrito de ejemplo: http://localhost:8080/carts/${cart._id}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Error al poblar la base de datos:', error);
    process.exit(1);
  }
}

seedDatabase();
