const express = require('express');
const { registerController, loginController, profileController } = require('../controllers/auth.controllers');
const router = express.Router();

router.post("/register", registerController);
router.post("/login", loginController);
router.get("/profile", profileController);  

module.exports = router;