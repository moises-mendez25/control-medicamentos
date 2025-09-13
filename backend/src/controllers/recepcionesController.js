const db = require('../db.js');

// Función para obtener todas las recepciones de productos
exports.getAllRecepciones = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM recepcionesproductos');
    res.status(200).json(rows);
  } catch (err) {
    console.error('Error al obtener recepciones:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para crear una nueva recepción de producto
exports.createRecepcion = async (req, res) => {
  const { fechaHoraRecepcion, numeroFactura, cantidad, lote, registroInvima, fechaVencimiento, descripcionEstado, productoId, proveedorId } = req.body;
  
  try {
    const [result] = await db.query(
      'INSERT INTO recepcionesproductos (fechaHoraRecepcion, numeroFactura, cantidad, lote, registroInvima, fechaVencimiento, descripcionEstado, productoId, proveedorId) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [fechaHoraRecepcion, numeroFactura, cantidad, lote, registroInvima, fechaVencimiento, descripcionEstado, productoId, proveedorId]
    );
    res.status(201).json({ id: result.insertId, message: 'Recepción de producto registrada con éxito.' });
  } catch (err) {
    console.error('Error al registrar recepción:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para obtener una recepción por ID
exports.getRecepcionById = async (req, res) => {
  const { id } = req.params;
  try {
    const [rows] = await db.query('SELECT * FROM recepcionesproductos WHERE idRecepcionesProductos = ?', [id]);
    if (rows.length > 0) {
      res.status(200).json(rows[0]);
    } else {
      res.status(404).json({ message: 'Recepción no encontrada.' });
    }
  } catch (err) {
    console.error('Error al obtener recepción:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para actualizar una recepción
exports.updateRecepcion = async (req, res) => {
  const { id } = req.params;
  const { fechaHoraRecepcion, numeroFactura, cantidad, lote, registroInvima, fechaVencimiento, descripcionEstado, productoId, proveedorId } = req.body;

  try {
    const [result] = await db.query(
      'UPDATE recepcionesproductos SET fechaHoraRecepcion = ?, numeroFactura = ?, cantidad = ?, lote = ?, registroInvima = ?, fechaVencimiento = ?, descripcionEstado = ?, productoId = ?, proveedorId = ? WHERE idRecepcionesProductos = ?',
      [fechaHoraRecepcion, numeroFactura, cantidad, lote, registroInvima, fechaVencimiento, descripcionEstado, productoId, proveedorId, id]
    );
    if (result.affectedRows > 0) {
      res.status(200).json({ message: 'Recepción actualizada con éxito.' });
    } else {
      res.status(404).json({ message: 'Recepción no encontrada.' });
    }
  } catch (err) {
    console.error('Error al actualizar recepción:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para eliminar una recepción
exports.deleteRecepcion = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await db.query('DELETE FROM recepcionesproductos WHERE idRecepcionesProductos = ?', [id]);
    if (result.affectedRows > 0) {
      res.status(200).json({ message: 'Recepción eliminada con éxito.' });
    } else {
      res.status(404).json({ message: 'Recepción no encontrada.' });
    }
  } catch (err) {
    console.error('Error al eliminar recepción:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};