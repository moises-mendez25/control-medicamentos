const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productosController');

// Ruta para obtener todos los productos y para crear uno nuevo
router.route('/')
  .get(productosController.getAllProductos)
  .post(productosController.createProducto);

// Rutas para obtener, actualizar y eliminar un producto por su código
router.route('/:codigo')
  .get(productosController.getProductoByCodigo)
  .put(productosController.updateProducto)
  .delete(productosController.deleteProducto);

module.exports = router;