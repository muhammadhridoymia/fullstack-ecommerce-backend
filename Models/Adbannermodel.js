const mongoose= require('mongoose')

const adbanner= new mongoose.Schema({
    adbanner:String,
    createdAt:{
        type:Date,
        default:Date.now,
    }
});

const adbannermodel=mongoose.model('adbanner',adbanner)
module.exports=adbannermodel;