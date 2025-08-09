const express = require('express');
const mongoose = require('mongoose');

const app = express();
const PORT = 3000;
const DB = 'mongodb://mongo:27017/mydb';

mongoose.connect(DB).then(() => console.log('connected to MongoDB')).catch(err => console.log(err));

app.get('/', (req, res) => res.send('Hello from Node + MongoDB'));
app.listen(PORT, () => console.log('App running on port ${port}'));
