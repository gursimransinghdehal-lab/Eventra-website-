const express = require('express');
const routes = express.Router();
const userController = require('../controller/usersController');
const paging= require("../middleware/paging")
const User = require("../model/usersModel");
const { authMiddleware, adminMiddleware } = require("../middleware/userauth");
routes.post('/register', userController.registerUser);
routes.post('/login',userController.userLogin);
// routes.get('/list', userController.userList);
// routes.get('/:userId', userController.getUserById);
// routes.patch('/edit/:userId',userController.userEditDetails);
// routes.patch('/status/:userId',userController.userEditStatus);
// module.exports = routes;
// user routes

routes.get('/list', authMiddleware, adminMiddleware, userController.userList);
routes.get('/:userId', authMiddleware, userController.getUserById);
routes.patch('/edit/:userId', authMiddleware, userController.userEditDetails);
routes.patch('/status/:userId', authMiddleware, adminMiddleware, userController.userEditStatus);
routes.delete("/delete",authMiddleware,adminMiddleware,userController.deleteUser);
 module.exports = routes;
