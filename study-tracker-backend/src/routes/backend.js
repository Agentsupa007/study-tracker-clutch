import { Router } from 'express'
import * as b from '../controllers/backendController.js'

const router = Router()

router.get('/topics', b.getTopics)
router.patch('/topics/:id/toggle', b.toggleTopic)
router.patch('/topics/:id/note', b.updateTopicNote)

router.get('/apis', b.getApis)
router.patch('/apis/:id/toggle', b.toggleApi)
router.patch('/apis/:id/note', b.updateApiNote)

export default router
