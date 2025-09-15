const express = require('express')
const router = express.Router()
const { register } = require('../controllers/userController')
const uploads = require('../middleware/multer')

router.post('/register',uploads.single('profilePicture'),register)

module.exports = router