const mongoose=require("mongoose");

const UserLoginSchema = new mongoose.Schema({
    username:{
        type:String,
        require:true
    },
    password:{
        type:String,
        require:true
    },
    age:{
        type:Number,
        require:true   
    },
    state:{
        type:String,
        require:true
    },
    gender:{
        type:String,
        require:true
    },
    married:{
        type:Boolean,
        require:true
    }
});

module.exports=mongoose.model("Userlogin",UserLoginSchema);
