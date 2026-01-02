// user schema only 

import mongoose from "mongoose";
import sessionSchema from "./session.model";

const userSchema = new mongoose.Schema({

    fullName: {
        type: String,
        required:true,
        trim:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        loweercaes:true,
        index:true,
    },
    password:{
        type:String,
        req,
        required:true,
    },
    authProvider:{
        type:String,
        enum:["local","google","github"],
        default:"local"
    },
    role:{
        type:String,
        enum:["USER","ADMIN"],
    },
    reefreshSesssions:{
        type:[sessionSchema],
        default:[]

    },
    isActive:{
        type:boolean,
        default:true
    },
},
    {
        timestamps:true
    }
);

export default userSchema;