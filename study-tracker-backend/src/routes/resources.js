import { Router } from 'express'
import * as r from '../controllers/resourcesController.js'

const router = Router()
router.get('/', r.getAllResources)
router.post('/', r.createResource)
router.delete('/:id', r.deleteResource)

export default router
