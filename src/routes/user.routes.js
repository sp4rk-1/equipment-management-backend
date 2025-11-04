import { Router } from 'express'

import { createUser, getUsers, getUser, updateUser, deleteUser } from '../controllers/user.controllers.js'

const router = Router()

// Create
router.post('/users', createUser)

// Read
router.get('/users', getUsers)

router.get('/users/:id', getUser)

// Update
// Update all data if we use put, if we want to make a partial update we use patch
router.patch('/users/:id', updateUser)

// Delete
router.delete('/users/:id', deleteUser)

export default router
