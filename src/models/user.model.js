import mongoose from "mongoose";
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

//we didnot make field for id as it is automatically generted by mongoDB
const userSchema = new mongoose.Schema({
    username :{
        type :String,
        required :true,
        unique :true,
        lowercase:true,
        trim :true,
        index :true  // not mandatory but optimized for seraching purpose
    },
    email :{
        type :String,
        required :true,
        unique :true,
        trim :true
    },
    fullName :{
        type :String,
        required :true,
        trim :true
    },
    avatar :{
        type :String, // cloudinary service uploaded url
        required :true,
    },
    coverImage :{
        type :String, // cloudinary service uploaded url
    },
    password :{
        type :String,
        required :[true,'Password is mandatory!']
    },
    refreshToken :{
        type :String,
    },
    watchHistory: [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref :"Video"
        }
    ]

},{timestamps:true})


// NOTE : using mongoDb/mongoose custom methods and hooks like pre are good wont'be compatiblef for future use with sql that's why going with making separted unified functions
/*
// pre hook ek middlware hai mongoose ka jo mongodb mein jab bhi data save honey jaarha ho usesy just pehly iss hook ka use krke koi function run krwa sktey ho like hashing password just before of user
userSchema.pre('save', async function(next){ // we dinot use arorw func here coz lack of this. access
    if(this.isModified('password')) { // only if password changed by user either first time or updated
        this.password = await bcrypt.hash(this.password,10)
    }
    next() // agle kaam honey do i.e save data now in db in this case

})


// custom methods in mongoose for mongoDb
userSchema.methods.comparePassword = async function (plainPassword){
   return await bcrypt.compare(plainPassword,this.password)
}

userSchema.methods.generateAccessToken = function(){
    const payload = {
        _id : this._id,
        email : this.email,
        username : this.username,
        fullName : this.fullName,
    }
    const token = jwt.sign(payload,process.env.ACCESS_TOKEN_SECRET_KEY,{expiresIn : process.env.ACCESS_TOKEN_EXPIRY}) 
    return token

}
userSchema.methods.generateRefreshToken = function(){
    const payload = {
        _id : this._id
       
    }
    const token = jwt.sign(payload,process.env.REFRESH_TOKEN_SECRET_KEY,{expiresIn : process.env.REFRESH_TOKEN_EXPIRY}) 
    return token

}

*/

export const User = mongoose.model('User',userSchema)
// ye User Model (User) mongoose ke dwara bnaya gya hai isliye ye direct db/mongodb se contact/call kr skata hai
// User Model is just like table/table schema in sql
//consider User model as a table like sql in 'xy' db in mongdb which there are columns defined in userShema for every that gonna be insert in the model/tbale/colection
// consider User model as table and each docoumnet/data in it as a row just like sql