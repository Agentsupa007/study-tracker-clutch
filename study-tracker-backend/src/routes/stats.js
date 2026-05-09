import { Router } from 'express'
import * as s from '../controllers/statsController.js'

const router = Router()
router.get('/', s.getStats)
router.post('/pomodoro', s.completePomodoro)

export default router
