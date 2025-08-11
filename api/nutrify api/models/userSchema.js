const { request } = require('express');
const mongoose = require('mongoose');



const userSchema = mongoose.Schema({
    name:{
        type:String,
        request:true
    },
    email:{
        type:String,
        request:true,

        
    },
    password:{
        type:String,
        request:true
    },
    age:{
        type:Number,
        request:true,
        min:12
    }
}

)
const userModel = mongoose.model("users",userSchema);
module.exports = userModel;
