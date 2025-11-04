import { Router } from 'express'

import {
  createEvent,
  getEvents,
  getOngoingEvents,
  getCompletedEvents,
  endEvent,
  deleteEvent
} from '../controllers/event.controllers.js'

const router = Router()

// Create
router.post('/events', createEvent)

// Read
router.get('/events', getEvents)

router.get('/ongoing-events', getOngoingEvents)

router.get('/completed-events', getCompletedEvents)

// Update
// Update all data if we use put, if we want to make a partial update we use patch
router.patch('/end-event/:id', endEvent)

// Delete
router.delete('/events/:id', deleteEvent)

export default router
