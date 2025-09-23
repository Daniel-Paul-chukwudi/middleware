const express = require('express')
const router = express.Router()

const {products,update} = require('../controllers/productController')

const uploads = require('../middleware/multer')

router.post('/products',uploads.array('productImages',5),products)
router.patch('/products/:id',uploads.array('productImages',5),update)

module.exports = router