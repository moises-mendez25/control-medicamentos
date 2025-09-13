const express = require('express');
const router = express.Router();
const recepcionesController = require('../controllers/recepcionesController');

// Ruta para obtener todas las recepciones y para crear una nueva
router.route('/')
  .get(recepcionesController.getAllRecepciones)
  .post(recepcionesController.createRecepcion);

// Rutas para obtener, actualizar y eliminar una recepción por su ID
router.route('/:id')
  .get(recepcionesController.getRecepcionById)
  .put(recepcionesController.updateRecepcion)
  .delete(recepcionesController.deleteRecepcion);

module.exports = router;