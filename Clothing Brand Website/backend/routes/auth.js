const express = require('express');
const { register, login, forgotPassword } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const { validate, userRegistrationSchema, userLoginSchema } = require('../middleware/validate');

const router = express.Router();

router.post('/register', validate(userRegistrationSchema), register);
router.post('/login', validate(userLoginSchema), login);
router.post('/forgot-password', forgotPassword);

module.exports = router;
