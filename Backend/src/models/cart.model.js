const mongoose = require("mongoose");
const cartSchema = new mongoose.Schema({
    user:{
        type: mongoose.Schema.Types.ObjectId,
        ref:"user",
        unique:true,
        required:true},

        items:[{
            food:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"food",required:true},
            quantity:{type:Number,min:1,default:1}}
        ]},
        {timestamps:true});

const cartModel = mongoose.model("cart",cartSchema);
module.exports = cartModel;