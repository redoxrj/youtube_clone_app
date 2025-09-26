import CustomError from "../utils/CustomError.js";

// har exprees ke middlware/function ke paas (err,req,res,next) inka access hota hai har jgh
export const  errorHandler =(err,req,res,next)=>{
    // console.log("errorStack" ,err.stack);
    console.log("errorHandler: " ,err.message);

//    if (err instanceof CustomError){
//     return res.status(err?.code).json({
//     success: err?.success,
//     message: err.message,
//   });
//    }

    // fallback for all errors from  this custom error class we created
  return res.status(err instanceof CustomError ?err.code: 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
    

}

//If you throw new Error('...') or new CustomError('....') inside any middleware, route handler, or controller:
//Express automatically catches that error internally.
//It then looks for the nearest error-handling middleware ((err, req, res, next) signature). {something which has four paramters (err,req,res,next) mainly err}
//In your app, that’s errorHandler.
/*
app.get('/fail', (req, res) => {
  throw new Error("Something went wrong");
});
//This will skip the rest of the pipeline and directly call errorHandler(err, req, res, next).
// last mein use krna in app.use() is mandatrory


*/
//If you don’t call next(err) or next() inside an error middleware, the pipeline ends (Express assumes you handled it).
// If you call next(err), Express forwards the same error object to the next error middleware.
// If you call next() without passing err, Express thinks the error is “handled” and continues like normal middlewares (not usually what you want in error handlers).
