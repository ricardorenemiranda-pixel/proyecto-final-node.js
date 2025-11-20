// Importamos el pool de conexiones de la DB
const pool = require('../db/db.config');
// Debe ser exactamente 'productos' y 'codigo_barra_ean'
const query = 'SELECT * FROM productos WHERE codigo_barra_ean = $1';
/**
 * Busca un producto por su código de barras (EAN).
 * @param {string} codigoEAN El código de barras a buscar.
 * @returns {Promise<object>} El objeto del producto encontrado.
 */
const findProductByEAN = async (codigoEAN) => {
    try {
        // Consulta SQL parametrizada para prevenir inyección SQL
        const query = 'SELECT * FROM productos WHERE codigo_barra_ean = $1';
        const result = await pool.query(query, [codigoEAN]);

        // Retorna el primer producto encontrado (si existe)
        return result.rows[0]; 
    } catch (error) {
        console.error("Error en findProductByEAN:", error.message);
        throw new Error('Error al buscar el producto en la base de datos.');
    }
};

// Exportamos la función para usarla en las rutas
module.exports = {
    findProductByEAN,
};