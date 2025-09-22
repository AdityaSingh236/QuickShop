const router = require('express').Router();
const productController = require('../controllers/productController');

router.get('/getAll', productController.getAllProducts);
router.post('/create', productController.createProduct);
router.get('/getById/:id', productController.getProductById);
router.put('/update/:id', productController.updateProduct);
router.delete('/delete/:id', productController.deleteProduct);

module.exports = router;
