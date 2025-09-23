console.log('daniel the debugger');
const express = require('express')
console.log('daniel cant even debug');

const router = express.Router()
const { register, getOne, verifyUser, login, getall, forgotPassword } = require('../controllers/userController')
const uploads = require('../middleware/multer')

router.post('/register',uploads.single('profilePicture'),register)
router.get('/user/:id', getOne)
router.get('/user/api/v1/:id', verifyUser)
router.post('/login', login)
router.get('/get', getall)
router.post('/reset', forgotPassword)

module.exports = router