const { Pool } = require('pg');
require('dotenv').config(); 

// La variable de entorno estándar en Render es DATABASE_URL
const pool = new Pool({
  // Render usa connectionString para su DB
  connectionString: process.env.DATABASE_URL, 
  
  // Opcional: Configuración para Render si usa SSL (recomendado para producción)
  ssl: {
    rejectUnauthorized: false
  }
});

// Verificación de conexión (Opcional, pero útil)
pool.query('SELECT NOW()', (err, res) => {
  if (err) {
    console.error('Error al intentar conectar con la DB:', err.message);
  } else {
    console.log('Conexión exitosa a la Base de Datos. Hora DB:', res.rows[0].now);
  }
});

module.exports = pool;