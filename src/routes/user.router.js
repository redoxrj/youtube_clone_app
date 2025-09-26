import {Router} from 'express'
import {changePassword, getCurrentUser, getUserProfileChannelDetails, getUserWatchHistory, loginUser, logoutuser, registerUser, restartSession, updateAvatar, updateUserDetails} from '../controllers/user.controller.js'
import {upload} from '../middlewares/multer.js'
import {changePasswordSchema, loginUserSchema, registerNewUserSchema, updateUserDetailsSchema} from '../controllers/user.validation.js'
import bodyValidator from '../middlewares/bodyValidator.js'
import {verifyToken} from '../middlewares/verifyToken.js'
import multer from 'multer'

const userRouter = Router()

userRouter.post('/register',upload.fields([
    {
        name:'avatar',
        maxCount :1

    },
    {
        name:'coverImage',
        maxCount :1
    },
]),bodyValidator(registerNewUserSchema),registerUser)

userRouter.post('/login',bodyValidator(loginUserSchema),loginUser)
userRouter.post('/logout',verifyToken,logoutuser)
userRouter.put('/restartSession',restartSession)
userRouter.put('/changePassword',bodyValidator(changePasswordSchema),verifyToken,changePassword)
userRouter.get('/getCurrentUser',verifyToken,getCurrentUser)
userRouter.put('/updateUserDetails',bodyValidator(updateUserDetailsSchema),verifyToken,updateUserDetails)
// heere order of middleare matters else will upload to our localSystem first of unathrntinvted user too
userRouter.put('/updateAvatar',verifyToken,upload.single('file'),updateAvatar)
userRouter.get('/getUserProfileChannelDetails',verifyToken,getUserProfileChannelDetails)
userRouter.get('/getUserWatchHistory',verifyToken,getUserWatchHistory)



export default userRouter