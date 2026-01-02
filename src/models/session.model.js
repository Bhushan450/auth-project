import mongoose from "mongoose";

const sessionSchema= new mongoose.Schema({

    refreshToken:{
        type:String,
        required:true,
    },
    deviceId:{
        type:String,
        required:true,
    },
    deviceType:{
        type:String,
        enum:["mobile","laptop","tablet"]
    },
    userAgent:{
        type:string,
    },
    ipaddress:{
        type:string,
    },
    lastUsedAT:{
        type:Date,
        default:Date.now
    },

},{timestamps:true},
  {_id:false}

);

export default sessionSchema;
