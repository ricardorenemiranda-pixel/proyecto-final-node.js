const express = require('express');
const cors = require('cors');
// NO necesitamos importar 'pool' aquí, solo en el modelo

// Importamos las rutas de productos
const productRoutes = require('./routes/product.routes'); 

require('dotenv').config(); 

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// ------------------------------------------------------------
// REGISTRAR RUTAS DE LA API
// ------------------------------------------------------------
// Todas las rutas de 'productRoutes' tendrán el prefijo '/api/productos'
app.use('/api/productos', productRoutes); 

// Ruta de prueba simple
app.get('/', (req, res) => {
    res.send('API de Inventario de Productos Perú está corriendo.');
});


// Iniciar el servidor
app.listen(PORT, () => {
  console.log(`Servidor de la API corriendo en http://localhost:${PORT}`);
});