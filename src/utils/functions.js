import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

export const hashPlainText =async(plainText)=>{ // better to use async with bcrypt func's

    const hashedText = await bcrypt.hash(plainText,10)
    return hashedText
}

export const comparePlainHashText = async (plainText,hashedText)=>{
    const result = await bcrypt.compare(plainText,hashedText)
    return result
}

export const generateAccessToken =(user)=>{ // jwt func's are by defualt sync so need await
    const payload= {
        _id:user?._id,
        email : user?.email,
        username : user?.username,
        fullName : user?.fullName,
    }
    const token = jwt.sign(payload,process.env.ACCESS_TOKEN_SECRET_KEY,{expiresIn:process.env.ACCESS_TOKEN_EXPIRY})
    return token

}
export const generateRefreshToken =(user)=>{
    const payload= {
        _id:user?._id,
    }
    const token = jwt.sign(payload,process.env.REFRESH_TOKEN_SECRET_KEY,{expiresIn:process.env.REFRESH_TOKEN_EXPIRY})
    return token

}

// const result = await hashPlainText('raju')
// console.log(result);
// const result2 = await comparePlainHashText('raju','$2b$10$5//V0zhqZ6CtITfbobETvuqRY18N6x9kA1yTNziJWAbewXkg27tRC')
// console.log(result2);

