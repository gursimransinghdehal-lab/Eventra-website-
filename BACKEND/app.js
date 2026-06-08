const express = require('express');
const cors = require('cors');
const app = express();
const userRouter = require('./routes/usersRoutes');
const eventsRouter = require('./routes/eventsRoutes');
const purchasesRouter = require('./routes/purchasesRoutes');

const path = require("path");


const AppError = require('./utils/appError');
// const {userAuth}=require("./middleware/userAuth")
const cookieParser = require("cookie-parser");
app.use(cookieParser());
app.use(cors());
app.use(express.json());

app.use(
  "/uploads/images",
  express.static(path.join(__dirname, "uploads/images")),
);

app.use('/api/v1/user',userRouter);
app.use('/api/v1/event',eventsRouter);
app.use('/api/v1/purchase',purchasesRouter);
app.use((req, res, next) => {
    next(new AppError(`Can't find ${req.originalUrl} on server`))
})



module.exports = app;