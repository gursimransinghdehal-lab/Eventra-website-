const express = require('express');
const routes = express.Router();
const eventsController = require('../controller/eventsController');
const multer = require('multer');
const path = require('path');
const paging= require("../middleware/paging")
const Event = require("../model/eventsModel");
const { authMiddleware, adminMiddleware } = require("../middleware/userauth");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, 'uploads/images');
  },
  filename: function (req, file, cb) {
    const randomNum = Math.floor(Math.random() * 1000000000);
    const ext = path.extname(file.originalname);
    cb(null, `events_${randomNum}${ext}`);
  }
});

const upload = multer({ storage });


// routes.post('/create', upload.single('photo'), eventsController.createEvents);
// routes.get('/list',eventsController.listEventsForAdmin);
// routes.post('/upcoming', eventsController.getUpcomingEventsForUsers);
// routes.get('/:eventId', eventsController.getEventsDetailsById);
// routes.patch('/edit/:eventId', upload.single('photo'), eventsController.editEventsById);
// routes.patch('/status/:eventId', eventsController.updateEventStatusById);




routes.post('/create', authMiddleware, adminMiddleware, upload.single('photo'), eventsController.createEvents);


// after purchase change 
// routes.get('/list', authMiddleware, adminMiddleware, eventsController.listEventsForAdmin);


routes.get('/list', authMiddleware, /* adminMiddleware, */ eventsController.listEventsForAdmin);


routes.get('/upcoming', authMiddleware, eventsController.getUpcomingEventsForUsers);
routes.get('/:eventId', authMiddleware, eventsController.getEventsDetailsById);
routes.patch('/edit/:eventId', authMiddleware, adminMiddleware, upload.single('photo'), eventsController.editEventsById);
routes.patch('/status/:eventId', authMiddleware, adminMiddleware, eventsController.updateEventStatusById);
routes.delete("/delete",authMiddleware,adminMiddleware,eventsController.deleteEventById);
module.exports = routes;