import Joi  from 'joi'

export const registerNewUserSchema = Joi.object({
    username : Joi.string().required().strict(),
    email : Joi.string().required().strict(),
    fullName : Joi.string().required().strict(),
    password : Joi.string().required().strict(),
})

export const loginUserSchema = Joi.object({
    username : Joi.string().strict(),
    email : Joi.string().email().strict(),
    password : Joi.string().required().strict(),
}).or('username','email')

export const changePasswordSchema = Joi.object({
    oldPassword : Joi.string().required().strict(),
    newPassword : Joi.string().required().strict(),
})
export const updateUserDetailsSchema = Joi.object({
    email : Joi.string().required().strict().email(),
    fullName : Joi.string().required().strict(),
})