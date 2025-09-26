// this asyncHandler is a kind of wrpaper for an sync task/func that is going to be passed inside method of this special higher order func and HOF will take it and returns it back after exucting
// this reduces Don't repeat prienciple, like wrting try cacth and async synatx for each db call/astync call in separate individual controller/servce
// async or try-cath ka warpper lgana har ek acppeted func as a parmater mein of this asyncHnadler highr order func

// const asyncHandler =(func)=>{}
// const asyncHandler =(func)=>{()=>{}} 
// const asyncHandler =(func)=>()=>{} // ek or faction mien pass krdia

// ek func accept kiya as a pramter in higer order func asyncHandler  and usey furtther ek func mien pass kr dia or usey async krdia ,or async func toh hmesha alwasy impliciytely promise return krta hi hai agar kuch retutn likha hai try mein toh reolve krdega wo primise use value kee sath try blovk mien or agar kuch error aaay yaani catch block mein gya toh reejct leeke uss error return krdeaga implictely
// jo func pass kiya hai usmien se req,res,next exract kr lia
// const asyncHandler =(func)=>async(req,res,next)=>{
//     try {
//         return await func(req,res,next) // jo func liya hai usko bass execute hi toh krna hai // agar suceess chala sab kcuh toh resolve leke niklega iss value ke sath but always return a promise implicyrly
        
//     } catch (error) { // agar kuch error aaya toh reject leke niklega iss eror ke sath but always return a promise implicyrly
//         res.status(error?.code||500).json({success :false,message : error?.message}) 
        
//     }
// } 

// MORE BETTER AS PER HIGER ORDER FUNC LEARNING:
const asyncHandler =(func)=>{
    return async(req,res,next)=>{ // since HOF has ability to return func as well, or express ke router ko function/callback hi chayie hota hai
        try {
           await func(req,res,next)
            
        } catch (error) { // koi sa bhi error aaygea agar given func mein khin bhi excute hotey toh yha catch ho jayega
            // console.log(error.stack); //very useful
            console.log(error.message);
            res.status(error?.code|| 500).json({success:false,message:error?.message || 'Something went wrong!'})
            
        }
    }

}




export default asyncHandler