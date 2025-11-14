const express = require('express');
const router = express.Router()
const petController = require('../controller/petController');

// CREATE (POST)
router.post('/new', petController.createPet)

// READ ONE (GET)
router.post('/', petController.readPetByName)

// READ ALL (GET)
router.post('/getall', petController.readPets)

// UPDATE (PUT)
router.put('/:id', petController.updatePetById)

// DELETE (DELETE)
router.delete('/:id', petController.deletePetById)

module.exports = router;