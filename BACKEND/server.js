const mongoose = require('mongoose');
const dotenv = require('dotenv');


dotenv.config({ path: "./config.env" })
const app = require('./app');

const DB = process.env.DATABASE.replace("<PASSWORD>", process.env.DATABASE_PASSWORD)

mongoose.connect(DB).then(() => {
    console.log('DB connection..')
}).catch(err => console.error('DB connection error:', err));

const port = process.env.PORT || 4000;

const server = app.listen(port, '0.0.0.0', (req, res) => {
    console.log('App runing on port : ', port)
})
