const router = require('express').Router();
const userController = require('../controllers/userController');

router.post('/signup', userController.signUp);
router.post('/login', userController.login);

// Uncomment and implement the following routes as needed
// router.get('/', userController.getAllUsers);
// router.post('/', userController.createUser);
// router.put('/:id', userController.updateUser);
// router.delete('/:id', userController.deleteUser);
// router.get('/:id', userController.getUserById);

module.exports = router;
