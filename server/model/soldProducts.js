const mongoose=require("mongoose");

const Products = new mongoose.Schema({
    name:{
        type:String,
        require:true
    },
    quantity:{
        type:Number,
        required:true
    },
    image:{
        type:String,
        required:true
    }
});

module.exports=mongoose.model("SoldItems",Products);