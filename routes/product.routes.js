const express = require('express');
const router = express.Router();
// Importamos la función de búsqueda de nuestro modelo
const productModel = require('../models/product.model'); 

// RUTA: GET /api/productos/buscar/:codigo
// Usada por la aplicación Flutter después de escanear
router.get('/buscar/:codigo', async (req, res) => {
    const codigoEAN = req.params.codigo;

    if (!codigoEAN) {
        return res.status(400).json({ message: 'Se requiere el código de barras.' });
    }

    try {
        const product = await productModel.findProductByEAN(codigoEAN);

        if (!product) {
            // Producto no encontrado
            return res.status(404).json({ message: 'Producto no encontrado con ese código EAN.' });
        }

        // Producto encontrado exitosamente
        res.status(200).json(product);

    } catch (error) {
        // Error interno del servidor o de la DB
        res.status(500).json({ message: 'Error interno del servidor.', error: error.message });
    }
});

module.exports = router;