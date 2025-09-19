const express = require()
const router = express.Router()

const {products,update} = require('../controllers/productController')

const uploads = require('../middleware/multer')

router.post('/products',uploads.array('productImages'),products)
router.patch('/products/:id',uploads.array('productImages'),update)

module.exports = router