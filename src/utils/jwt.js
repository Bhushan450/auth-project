// generateAccessAndRefreshTokens - user.controller 
// access token generation
// refreshtoken generation 
import userSchema from "../models/user.model";
import { Jwt } from "jsonwebtoken";


const generateAccessT=userSchema.methods.generateAccessToken= function(){
    return jwt.sign(
        {
           _id: this._id,
           email:this.email,
           fullName:fullName
        },
           process.env.ACCESS_TOKEN_SECRET,
        {
           expiresIn : process.env.ACCESS_TOKEN_EXPIRY,
        }
    )
}

const generateRefreshT=userSchema.methods.generateRefreshToken = function(){
    return jwt.sign(
        {
            _id: this._id,
           email:this.email,
           fullName:fullName
        },
        process.env.REFRESH_TOKEN_SECRET,
        {
            expiresIn : process.env.REFRESH_TOKEN_EXPIRY,
        }
    
    )
}

export {generateAccessT} 
export {generateRefreshT}

