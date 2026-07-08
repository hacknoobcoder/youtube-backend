import mongoose from "mongoose";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken"

const userSchema = new mongoose.Schema({
    username : {
        type : String,
        required : true,
        unique : true,
        lowerCase : true,
        trim : true,
        index : true,

    },
    email:{
        type : String,
        required : true,
        unique : true,
        lowerCase : true,

    },
    password :{
        type: String,
        required : [true, "password is required"]
        
    },
    fullname :{
        type : String,
        required : true,
        index : true,
    },
    avatar :{
        type : String,
        required : true,
    },
    coverImg : {
        type : String,

    },
    watchHistory : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "Video"
        }
    ],
    refreshToken : {
        type : String,

    }

    

},{timestamps : true})

// bcryp hash for securly you password save from any hacking 

userSchema.pre("save", async function () {

    if (!this.isModified("password")) return

    this.password = await bcrypt.hash(this.password, 10)

})

userSchema.methods.isPasswordCorrect = async function(password) {
    return await bcrypt.compare(password,this.password)
    
    
}
// 

// acces token need user for login your authentication purpose JWT jason web token 

userSchema.methods.generateAccessToken = function(){
    return jwt.sign({
        _id : this._id,
        email : this.email,
        username : this.username,
        fullname : this.fullname,
    },process.env.ACCESS_TOKEN_SECRET,
    {
        expiresIn : process.env.ACCESS_TOKEN_EXPIRY 
    }
)
}
// 

// refresh token match database and refersh token are same in database we manage your authentication 

userSchema.methods.genrateRefreshToken = function(){

        return jwt.sign({
        _id : this._id,

    },process.env.REFRESH_TOKEN_SECRET,
    {
        expiresIn : process.env.REFRESH_TOKEN_EXPIRY 
    }
)
}
// 

export const  User = mongoose.model("User",userSchema)