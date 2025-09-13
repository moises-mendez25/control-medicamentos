const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_DATABASE,
  
});
/** 
// A function to test the connection
async function testConnection() {
  try {
    const connection = await pool.getConnection();
    console.log('¡Conexión a la base de datos exitosa! 🎉');
    connection.release(); // Release the connection back to the pool
  } catch (err) {
    console.error('Error al conectar a la base de datos: ❌', err.message);
    process.exit(1); // Exit with an error code
  } finally {
    pool.end(); // Close the pool after the test
  }
}

testConnection();

*/

module.exports = pool;