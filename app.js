const dotenv = require("dotenv");
dotenv.config();

const cors = require("cors");

const connecToDb = require('./db/db');
connecToDb();

const express = require("express");
const app = express();
app.use(cors());


app.get("/",(req,res)=>{
    res.send("Hello World");
}) 

module.exports = app;