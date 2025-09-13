const db = require('../db.js');

// Función para obtener todos los productos
exports.getAllProductos = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM productos');
    res.status(200).json(rows);
  } catch (err) {
    console.error('Error al obtener productos:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para crear un nuevo producto
exports.createProducto = async (req, res) => {
  const { codigo, nombre, descripcion, estado, nombreLaboratorio, fechaRegistro } = req.body;
  
  try {
    const [result] = await db.query(
      'INSERT INTO productos (codigo, nombre, descripcion, estado, nombreLaboratorio, fechaRegistro) VALUES (?, ?, ?, ?, ?, ?)',
      [codigo, nombre, descripcion, estado, nombreLaboratorio, fechaRegistro]
    );
    res.status(201).json({ id: result.insertId, message: 'Producto creado con éxito.' });
  } catch (err) {
    console.error('Error al crear producto:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para obtener un producto por CÓDIGO
exports.getProductoByCodigo = async (req, res) => {
  const { codigo } = req.params;
  try {
    const [rows] = await db.query('SELECT * FROM productos WHERE codigo = ?', [codigo]);
    if (rows.length > 0) {
      res.status(200).json(rows[0]);
    } else {
      res.status(404).json({ message: 'Producto no encontrado.' });
    }
  } catch (err) {
    console.error('Error al obtener producto:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para actualizar un producto
exports.updateProducto = async (req, res) => {
  const { codigo } = req.params;
  const { nombre, descripcion, estado, nombreLaboratorio, fechaRegistro } = req.body;

  try {
    const [result] = await db.query(
      'UPDATE productos SET nombre = ?, descripcion = ?, estado = ?, nombreLaboratorio = ?, fechaRegistro = ? WHERE codigo = ?',
      [nombre, descripcion, estado, nombreLaboratorio, fechaRegistro, codigo]
    );
    if (result.affectedRows > 0) {
      res.status(200).json({ message: 'Producto actualizado con éxito.' });
    } else {
      res.status(404).json({ message: 'Producto no encontrado.' });
    }
  } catch (err) {
    console.error('Error al actualizar producto:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para eliminar un producto
exports.deleteProducto = async (req, res) => {
  const { codigo } = req.params;
  try {
    const [result] = await db.query('DELETE FROM productos WHERE codigo = ?', [codigo]);
    if (result.affectedRows > 0) {
      res.status(200).json({ message: 'Producto eliminado con éxito.' });
    } else {
      res.status(404).json({ message: 'Producto no encontrado.' });
    }
  } catch (err) {
    console.error('Error al eliminar producto:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};