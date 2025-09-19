console.log('daniel the debugger');
const express = require('express')
console.log('daniel cant even debug');

const router = express.Router()
const { register, getOne } = require('../controllers/userController')
const uploads = require('../middleware/multer')

router.post('/register',uploads.single('profilePicture'),register)
router.get('/user/:id', getOne)

module.exports = router