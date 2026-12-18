const express = require('express');
const { default: mongoose } = require('mongoose');
const { type } = require('node:os');

const bookSchema = mongoose.express({
    title :{
        type : String,
        min : 3,
        required : true
    },
    author : {
        type : String,
        required : true,
    },
    isbn : {
        type : String,
        required : true,
        unique : true
    },
    category : {
        type : String,
        required : true
    },
    price : {
        type :Number,
        required : true,
        min : 8
    }
})

const userModel = mongoose.model("user",userSchema)

module.exports = userModel
