const express = require('express');
const router = express.Router();
const proveedoresController = require('../controllers/proveedoresController');

// Ruta para obtener todos los proveedores y para crear uno nuevo
router.route('/')
  .get(proveedoresController.getAllProveedores)
  .post(proveedoresController.createProveedor);

// Rutas para obtener, actualizar y eliminar un proveedor por su ID
router.route('/:numberIdentificacion')
  .get(proveedoresController.getProveedorByNumeroIdentificacion)
  .put(proveedoresController.updateProveedor)
  .delete(proveedoresController.deleteProveedor);

module.exports = router;