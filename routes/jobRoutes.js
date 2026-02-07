const express = require('express')
const auth = require('../middleware/authMiddleware')
const controller = require('../controllers/jobController')
const router = express.Router()

router.post('/', auth, controller.createJob)
router.get('/', auth, controller.getJobs)
router.get('/:id', auth, controller.getJob)
router.put('/:id', auth, controller.updateJob)
router.delete('/:id', auth, controller.deleteJob)

module.exports = router
