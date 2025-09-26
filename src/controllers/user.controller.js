import ApiResponse from "../utils/ApiResponse.js"
import asyncHandler from "../utils/asyncHandler.js"
import CustomError from "../utils/CustomError.js"
import cloudinaryUpload from '../utils/Cloudinary.js'
import {User} from '../models/user.model.js'
import { comparePlainHashText, generateAccessToken, generateRefreshToken, hashPlainText } from "../utils/functions.js"
import jwt from 'jsonwebtoken'
import mongoose from "mongoose"


export const registerUser= asyncHandler(async(req,res)=>{
    const {username,email,fullName,password} = req?.body
    
    //throw new CustomError is nothing but upgraded customer verison of throw new Error
    // if (1==1) throw new CustomError(400,'custom error hai') // ye catch ho jaygga asyncHandler mein automaticaly cath block mein afcourse , throw new Error krnry se hmesha
    // console.log(req);
    // console.log(req?.body);
    // console.log(req?.file);
    // console.log(req?.files);
    // console.log(req?.files?.avatar);
    
    if(!req?.files?.avatar) throw new CustomError(400,'Avatar Image is required')
    const avatarLocalPath = req?.files?.avatar?.[0]?.path    
    const coverImageLocalPath = req?.files?.coverImage?.[0]?.path // full safety check using optinla chaining else cannot read propertirds of undefined reading 0  error aayge 
    // console.log(avatarLocalPath);
    // console.log(coverImageLocalPath);
    let avatarCloudinaryResult= null
    let coverImageCloudinaryResult= null
    if(avatarLocalPath){
        avatarCloudinaryResult = await cloudinaryUpload(avatarLocalPath)    
    } 
        
    if(coverImageLocalPath){
        coverImageCloudinaryResult =  await cloudinaryUpload(coverImageLocalPath)
    }  
        // console.log("avatarCloudinaryResult",avatarCloudinaryResult);
        // console.log("coverImageCloudinaryResult",coverImageCloudinaryResult);
    // const isUserExists = await User.findOne({username})
    const isUserExists = await User.findOne({ // just like top 1 in sql
        $or :[{username},{email}]
    })
    // console.log(isUserExists);
    if(isUserExists) throw new CustomError(409,'username or email Already Exists!')
    const hashedPassword = await hashPlainText(password) 
    // console.log(hashedPassword);
     
     const createdUser = await User.create({ // like sql table mein insert method
        username : username,
        email,
        fullName,
        avatar : avatarCloudinaryResult?.url,
        coverImage : coverImageCloudinaryResult?.url || null,
        password : hashedPassword

     })  
    // console.log(createdUser);

    const user = await User.findById(createdUser?._id).select('-password -updatedAt')
    // console.log(user);
    // console.log(user?.coverImage);
    
    // if(!user?.coverImage) console.log("no cover");

    if(!user){
          throw new CustomError(500,'something went wrong while creating user!')
    }
      
    res.status(201).json(new ApiResponse(201,'user created Successfully!',user)) // isliye class bnaayi thi likhna na pdein baar bar res.json ke ander ke each key-value pair ka collective Object
})

export const loginUser = asyncHandler(async(req,res)=>{
  const {username,email,password} =req?.body
//   console.log(req.body);

    const user = await User.findOne({
        $or:[{username},{email}]
    })
    if(!user) throw new CustomError(400,'User Does Not Exists!')
        // console.log(user);
    const isPasswordMatched = await comparePlainHashText(password,user?.password)
     if(!isPasswordMatched) throw new CustomError(400,'Invalid Password')
    
    const accessToken = generateAccessToken(user)
    const refreshToken = generateRefreshToken(user)
    // console.log(accessToken);
    // console.log(refreshToken);

    const result = await User.findByIdAndUpdate(user?._id,{

        $set : {
            'refreshToken' :refreshToken,
            // 'coverImage' :'http://res.cloudinary.com/dxveabdbw/image/upload/v1758456314/rvdsab84jglc9g47ygmk.jpg'
        }
            
        },{new:true,runValidators:true} // updated documnet milega + coresspoening fields validations enable ho jayengey
    ).select('-password')
    // console.log("resuklt",result);
    // result.accessToken=accessToken //  wont' work diretly coz result here is a Mongoose document/object
    const userObj = result.toObject() // convert to plain object
    userObj.accessToken=accessToken
    const options={
        httpOnly :true, // now only seerver can access and set user's  browesercookie not even user
        secure :true
    }
    
    res.status(200).cookie('accessToken',accessToken,options).cookie('refreshToken',refreshToken,options).json(new ApiResponse(200,'Login Success',userObj))
    // we are sending accessToken and refreshToken in data reposponse coz mobile phones mein cookies ni hoti /use-case sepcific

})

export const logoutuser = asyncHandler(async(req,res)=>{
    // console.log("user : ",req.user);
    const userId = req.user?._id
   if(!userId) throw new CustomError(400,'Invalid User')
   const user = await User.findById(userId)
   if(!user) throw new CustomError(400,'Invalid User')

//    console.log(user);
    await User.findByIdAndUpdate(userId,{
        $set : {
            'refreshToken' : null
        }
    })

     const options={
        httpOnly :true, 
        secure :true
    }

    
    res.status(200).clearCookie('refreshToken',options).clearCookie('accessToken',options).json(new ApiResponse(200,'Log out Success!'))
})

//app.use(cookieParser) in third party middrlware like multer also kaa kaam bs mianly ye hota hai ki req object mein kcuh extra/addiotional key:value pair(s) add kr dety h
export const restartSession = asyncHandler(async(req,res)=>{
    // console.log(req.headers);
    // console.log(req.cookies);
    // const {refreshToken1 : incomingRefreshToken} = req.cookies
    const incomingRefreshToken = req.cookies?.refreshToken ||  req.headers?.['authorization']
    // console.log(incomingRefreshToken);
    let decoded;
    try {
        decoded = jwt.verify(incomingRefreshToken,process.env.REFRESH_TOKEN_SECRET_KEY)
    } catch (error) {
        console.log(error.message);
        
    }
    if(!decoded) throw new CustomError(401,'Invalid Refresh Token!')
        // console.log(decoded);
    const decodedUserid = decoded?._id
    if(!decodedUserid) throw new CustomError(401,'Invalid user!')
       const user = await User.findById(decodedUserid) 
    // console.log(user);
    if(!(user || user?.refreshToken) ) throw new CustomError(401,'Invalid user!')

    const dbStoredRefreshToken= user?.refreshToken
    // below check is mandat if user got someon'e refrsh token anyhow, he will then get other's accessToken (main AUth token) and can do misuse ??depends
    if(incomingRefreshToken!==dbStoredRefreshToken) throw new CustomError(401,'Invalid user Refresh Token!') 

    const newAccessToken = generateAccessToken(user)
    const newRefreshToken = generateRefreshToken(user)
    // console.log(newAccessToken);
    // console.log(newRefreshToken);
    await User.findByIdAndUpdate(user?._id,{
        $set:{
            'refreshToken' :newRefreshToken
        }
    })
    
        
    res.status(200).cookie('accessToken',newAccessToken).cookie('refreshToken',newRefreshToken).json(new ApiResponse(200,'User session restarted!',{newAccessToken,newRefreshToken}))
})

export const changePassword =asyncHandler(async(req,res)=>{
    const {oldPassword,newPassword} = req.body
    const userId = req?.user?._id
    // console.log(userId);
    const user =  await User.findById(userId)
    // console.log(user);
    const isPasswordMatch = await comparePlainHashText(oldPassword,user?.password)
    if(!isPasswordMatch) throw new CustomError(400,'Old Password didnot matched')
    const isPasswordsSame = await comparePlainHashText(newPassword,user?.password)
    if(isPasswordsSame) throw new CustomError(400,'New password and old Password must be diffrent')
        
      const newHashedPassword  = await hashPlainText(newPassword)  

     await User.findByIdAndUpdate(userId,{
        $set :{
            'password' : newHashedPassword
        }
     },{new :true,runValidators :true})   

    res.status(201).json(new ApiResponse(201,'Password Changed Successfully!'))
})

export const getCurrentUser = asyncHandler(async(req,res)=>{

    const userId = req.user?._id
    const user =await User.findById(userId).select('-password')
    // assuming user exists


    res.status(200).json(new ApiResponse(200,'OK',user))

})
export const updateUserDetails = asyncHandler(async(req,res)=>{
    const {email,fullName,} =req.body
    const userId =  req.user?._id
    const user = await User.findById(userId)
    if(!user) throw new CustomError(404,'User not found')

    await User.findByIdAndUpdate(userId,{
        $set :{
            'email' : email,
            'fullName' : fullName,
        }
    })    

    res.status(201).json(new ApiResponse(200,'user info updated successfully!'))

})
export const updateAvatar= asyncHandler(async(req,res)=>{
    const localFilePath = req.file?.path
    if(!localFilePath) throw new CustomError(400,'Avatar Image is Mandatory')
     const cloudResult = await cloudinaryUpload(localFilePath)   
    if(!cloudResult?.url) throw new CustomError(500,'Error while uploading Image')

    const userId =  req.user?._id
    const user = await User.findById(userId)

    await User.findByIdAndUpdate(userId,{
        $set :{
            'avatar' : cloudResult?.url,
        }
    })    

    res.status(201).json(new ApiResponse(200,'user avatar updated successfully!'))

})

export const getUserProfileChannelDetails= asyncHandler(async(req,res)=>{
    // const {username} = req.params
    // console.log(req.params);
    const {username} = req.query
    // console.log(req.query);
    // console.log(username);
    if(!username?.trim()) throw new CustomError(400,'No username to fetch!')

        // const user = await User.find({username : username?.trim()})
        // console.log(user); [] array in case of non-existence of a username

     //aggregate pipllines yaani stages or kuhc, ksii mongoose Model ke aggregate fucntuion ko ek array chayie hotah hai consistes of n objects , each object refer to 1 stage(consiting of all satges make a pipelline) //aggregation queries use krney ke liye(just like complex queryioes in sql) // each stage ka resultant output next stage ke input data ka kaam krega
      const result = await User.aggregate([
        {
            $match : { // just like where in sql
                'username' :username?.trim()
            }
        },
        {
            $lookup : {  // like join(left join i guess)
                from : 'subscriptions', //since every model automaltly plural ban jata db m
                localField : '_id',
                foreignField : 'channel',
                as : 'UserSubscribersArray' // araay aata hai hmessha llokup se even
            }
        },
        {
            $lookup : { 
                from : 'subscriptions',
                localField : '_id',
                foreignField : 'subscriber',
                as : 'UserSubscribedToArray'
            }
        },
        {
            $addFields: { // extra fillds add manually
                UserSubscribersCount : { $size : '$UserSubscribersArray'}, // $ coz UserSubscribersArray is now external calauclted alias filed not actually docuemnt of db ke // $size for size of array i guess
                UserSubscribedToCount : {
                    $size : '$UserSubscribedToArray'
                },
                isSubscribed : { // condition operator $cond
                    $cond : { // $in  works both for objects and array
                        if: {$in : [req?.user?._id,'$UserSubscribersArray.subscriber']},
                        then : true,
                        else : false

                    }
                }

            }
        },
        {
            $project : { // that measns istead of all columns/fileds just show some selected fileds only , select in sql
                _id :1,
                username :1,
                email :1,
                fullName :1,
                avatar :1,
                coverImage :1,
                createdAt :1,
                UserSubscribersArray :1,
                UserSubscribedToArray :1,
                UserSubscribersCount :1,
                UserSubscribedToCount :1,
                isSubscribed :1,
            }
        }
       
      ])  
    //   console.log(result);
    if (result?.length<1) throw new CustomError(400,'User details not found')
        
    res.status(200).json(new ApiResponse(200,'User Channel Details Fetched Successfully!',result?.[0]))

})

export const getUserWatchHistory= asyncHandler(async(req,res)=>{
   const userid = req?.user?._id
//    console.log(userid);  
  
  const result = await User.aggregate([
    {
        $match : {
            // '_id' : userid // wont' work will get [] coz value of _id internally is something like this Objectid('68cfe9f9bcc1b2f7eae340b5') and userid value is just '68cfe9f9bcc1b2f7eae340b5'
            '_id' : new mongoose.Types.ObjectId(userid) // so convert it in ObjectId type first via mongoose method
        }
    },
    {
        $lookup : {
            from : 'videos',
            localField : 'watchHistory',
            foreignField : '_id',
            as  : 'watchHistoryArray',
            pipeline : [ // sub-pupline use for nested lookup's things we can do deeper
               {
                $lookup : {
                    from : 'users',
                    localField : 'owner',
                    foreignField : '_id',
                    as  : 'ownerDetailsArray',

               },
               
            },
            {
                $project : {
                    'fullName' :1,
                    'username' :1
                }
            }
            ]
        },
    }
  ])
//   console.log(result);
//   console.log(result?.[0]?.watchHistoryArray);
  
    res.status(200).json(new ApiResponse(200,'user watch histoy fechted!', result?.[0]?.watchHistoryArray))
}
)
