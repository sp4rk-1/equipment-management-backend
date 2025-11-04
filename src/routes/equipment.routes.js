import { Router } from 'express'

import {
  createEquipment,
  getEquipment,
  getEquipmentById,
  updateEquipment,
  deleteEquipment
} from '../controllers/equipment.controllers.js'

const router = Router()

// Create
router.post('/equipment', createEquipment)

// Read
router.get('/equipment', getEquipment)

router.get('/equipment/:id', getEquipmentById)

// Update
// Update all data if we use put, if we want to make a partial update we use patch
router.patch('/equipment/:id', updateEquipment)

// Delete
router.delete('/equipment/:id', deleteEquipment)

export default router
