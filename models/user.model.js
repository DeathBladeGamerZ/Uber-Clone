const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const userSchema = new mongoose.Schema({
    fullname:{
        firstname:{
            type: String,
            required: true,
            minlength:[5,"First Name atleast 5 Char long"]
        },
        lastname:{
            type: String,
            minlength:[5,"Last Name atleast 5 Char long"]
        }
    },
    email:{
        type:String,
        required:true,
        unique:true,
        minlength:[10,"Email must be 10 char long"]
    },
    password:{
        type:String,
        required:true,
        select : false
    },
    socketId:{
        type:String
    },
})

userSchema.methods.generateAuthToken = 
