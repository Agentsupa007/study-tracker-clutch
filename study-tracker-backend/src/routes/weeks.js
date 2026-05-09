import { Router } from 'express'
import * as weeks from '../controllers/weeksController.js'

const router = Router()

router.get('/', weeks.getAllWeeks)
router.post('/', weeks.createWeek)
router.put('/:id', weeks.updateWeek)
router.delete('/:id', weeks.deleteWeek)

router.post('/:id/groups', weeks.addGroup)
router.delete('/:id/groups/:groupId', weeks.deleteGroup)

router.post('/:id/groups/:groupId/tasks', weeks.addTask)
router.put('/:id/groups/:groupId/tasks/:taskId', weeks.updateTask)
router.patch('/:id/groups/:groupId/tasks/:taskId/toggle', weeks.toggleTask)
router.delete('/:id/groups/:groupId/tasks/:taskId', weeks.deleteTask)

export default router
