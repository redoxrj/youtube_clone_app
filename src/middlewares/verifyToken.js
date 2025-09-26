import CustomError from "../utils/CustomError.js";
import jwt from 'jsonwebtoken'

//we are taking req.headers?.['authorization'] into consideration coz mobile app dont't have cookies
export const verifyToken = (req,_,next)=>{
        // alwsys accessToken is required for authroized endpoints not refresh token
        const authToken = req.cookies?.['accessToken'] || req.headers?.['authorization']?.replace('Bearer ','')
        if(!authToken) throw new CustomError(401,'Unauthorized Request')
        // console.log(authToken);
        // console.log(req.headers);
         let decoded;
         try {
             decoded = jwt.verify(authToken,process.env.ACCESS_TOKEN_SECRET_KEY)
           //  console.log(decoded);
         } catch (error) {
            console.log(error.message);
        
         }
    
        if(!decoded) throw new CustomError(401,'Invalid Request')
        req.user=decoded
        next()
    

}
/*
concept of accessToken and refreshToken :
saara khel accessToken ka hai ,valid accessToken chaayie har authrincated request ke liye only | not refreshToken(isesy kaam ni chlega)
accessToken is generally short lived say(15m,1h,1d) whereas refreshToken is longed live(12h,7d)
database mein hum humesha user ka refresh token stored rkhtey hai
suppose 15m ka  accessToken expire honey wala hai so frontend guy ko jaise hi 401 unauthorized ka error aayega wo hmaari ek restartSession ke endpoint mein refreshToken daal dega user ka existing,hum veroify kar lenegy agr wo refreshToken valid hai and same hai that coressndponding user ka against(via db),then usko new accessToken de dengey and uska session phir se active ho jayega else usko har 15 min mien usrname/pass se login krna pdega
BEST SECUIRTY WISE
*/