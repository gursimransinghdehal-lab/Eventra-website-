const express = require('express');
const routes = express.Router();
const paging= require("../middleware/paging")
const Purchase = require("../model/purchasesModel")
const purchasesController = require('../controller/purchasesController');
const { authMiddleware, adminMiddleware } = require("../middleware/userauth");
// routes.post('/events', purchasesController.purchaseEvents);
// routes.get('/list' ,purchasesController.purchasedEventsListForAdmin);
// routes.get('/eventslist/:userId',purchasesController.purchasedEventsByUserId);
// module.exports = routes;

routes.post('/events', authMiddleware, purchasesController.purchaseEvents);
routes.get('/list', authMiddleware, adminMiddleware, purchasesController.purchasedEventsListForAdmin);

routes.get('/events/list/:userId',  authMiddleware, purchasesController.purchasedEventsByUserId);
module.exports = routes;