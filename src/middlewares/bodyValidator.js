import CustomError from "../utils/CustomError.js";

//By default, Joi only validates JavaScript objects (like req.body), not file uploads. Since req.files is provided by Multer (as an object containing file metadata), Joi cannot directly validate those files.

const bodyValidator = (bodySchema) => { // this is also HOF
    return async (req, res, next) => {
      if(!req.body) throw new CustomError(400,'Invalid Request Body')

      const result = bodySchema.validate(req.body);
      //  console.log("result",result);

      if (result.error) {
        let ErrorArr = result?.error?.details[0]?.message.split('"');
        // console.log('ErrorArr',ErrorArr);

        // return res.status(400).json({flag_message :`${ErrorArr[1]}${ErrorArr[2]}` ,flag:0})
        throw new CustomError(400,`${ErrorArr[1]}${ErrorArr[2]}`)

      }
      if (!req.value) {
        req.value = {};
      }
      req.value["body"] = result.value;
      // console.log("done");
      
      next();
    };
  };

export default bodyValidator