const db = require('../db.js');

// Función para obtener todos los proveedores
exports.getAllProveedores = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM proveedores');
    res.status(200).json(rows);
  } catch (err) {
    console.error('Error al obtener proveedores:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para crear un nuevo proveedor
exports.createProveedor = async (req, res) => {
  const { tipoIdentificacion, numeroIdentificacion, nombreRazonSocial, direccion, nombreContacto, celularContacto, actividadEconomica } = req.body;

  try {
    const [result] = await db.query(
      'INSERT INTO proveedores (tipoIdentificacion, numeroIdentificacion, nombreRazonSocial, direccion, nombreContacto, celularContacto, actividadEconomica) VALUES (?, ?, ?, ?, ?, ?, ?)',
      [tipoIdentificacion, numeroIdentificacion, nombreRazonSocial, direccion, nombreContacto, celularContacto, JSON.stringify(actividadEconomica)]
    );
    res.status(201).json({ id: result.insertId, message: 'Proveedor creado con éxito.' });
  } catch (err) {
    console.error('Error al crear proveedor:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para obtener un proveedor por NUMERO IDENTIFICACION
exports.getProveedorByNumeroIdentificacion = async (req, res) => {
  const { numberIdentificacion} = req.params;
  try {
    const [rows] = await db.query('SELECT * FROM proveedores WHERE numeroIdentificacion = ?', [numberIdentificacion]);
    if (rows.length > 0) {
      res.status(200).json(rows[0]);
    } else {
      res.status(404).json({ message: 'Proveedor no encontrado.' });
    }
  } catch (err) {
    console.error('Error al obtener proveedor:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para actualizar un proveedor
exports.updateProveedor = async (req, res) => {
  const { numberIdentificacion } = req.params;
  const { tipoIdentificacion, nombreRazonSocial, direccion, nombreContacto, celularContacto, actividadEconomica } = req.body;

  try {
    const [result] = await db.query(
      'UPDATE proveedores SET tipoIdentificacion = ?, nombreRazonSocial = ?, direccion = ?, nombreContacto = ?, celularContacto = ?, actividadEconomica = ? WHERE numeroIdentificacion = ?',
      [tipoIdentificacion, nombreRazonSocial, direccion, nombreContacto, celularContacto, JSON.stringify(actividadEconomica), numberIdentificacion]
    );
    if (result.affectedRows > 0) {
      res.status(200).json({ message: 'Proveedor actualizado con éxito.' });
    } else {
      res.status(404).json({ message: 'Proveedor no encontrado.' });
    }
  } catch (err) {
    console.error('Error al actualizar proveedor:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};

// Función para eliminar un proveedor
exports.deleteProveedor = async (req, res) => {
  const { numberIdentificacion } = req.params;
  try {
    const [result] = await db.query('DELETE FROM proveedores WHERE numeroIdentificacion = ?', [numberIdentificacion]);
    if (result.affectedRows > 0) {
      res.status(200).json({ message: 'Proveedor eliminado con éxito.' });
    } else {
      res.status(404).json({ message: 'Proveedor no encontrado.' });
    }
  } catch (err) {
    console.error('Error al eliminar proveedor:', err);
    res.status(500).json({ message: 'Error interno del servidor.' });
  }
};