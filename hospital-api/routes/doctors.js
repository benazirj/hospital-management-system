const express = require('express');
const router = express.Router();
const controller = require('../controllers/doctorController');

router.post('/', controller.addDoctor);
router.get('/', controller.getDoctors);
router.put('/:id', controller.updateDoctor);
router.delete('/:id', controller.deleteDoctor);

module.exports = router;


