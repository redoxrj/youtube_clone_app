import express from 'express'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import userRouter from './routes/user.router.js'
import {errorHandler} from './middlewares/errorHandler.js'

const app = express()
// app.use() hum kisi middlware ya conifguation set ke liye  use krtey hai
app.use(cookieParser())//cookie-parser is a powerful middlweware that set and get user's browser cookies(full control),only server can access and set user(s) cookies
app.use(cors()) // allow requests from all origin(cross origin resourse sharing)
app.use(express.json({
    limit :"100kb"
}))  
// to deal with json body req, no need body-parser (third party packagage)now
// built-in middleware function that parses incoming requests with JSON payloads ,we can set alloweed size also of payload(json biody),Controls the maximum request body size // for parsing application/json
app.use(express.urlencoded({extended:true})) // url query param encode like empty space into %20 ,deep object inside it // for parsing application/x-www-form-urlencoded
//NOTE: req.body Contains key-value pairs of data submitted in the request body. By default, it is undefined, and is populated when you use body-parsing middleware such as express.json() or express.urlencoded().
// app.use(defaultMiddlware) // cusotm middlware we made that will run everbytime any route is hit in whole app created routes // Applied to all routes ,eg-we can use AuthMidllware for all routes simply at once jiseyy sbhi routes pe apply ho jayega ek sath

app.get('/',(req,res)=>{
    //In Express, the order matters. so first will be .status then .json
    res.status(200).json({success :true,message :'welcome to server',})
  
})

app.use('/api/v1/users',userRouter) // express.Router() se router bnaya hai toh usko use krney ke liye middlware lgega









// here we setted this custom middleware to a particular route only instead of all routes // mutiple custom middlwares to same route
app.post('/test',defaultMiddlware,(req,res,next)=>{
    console.log('yo i am 2nd custom middleware');
    // console.log(req?.headers); //whole req?.headers object
    if(!req?.headers[`x-api-key`]){
        return res.status(400).json({success :false,message :'plesae enter Secret key'})
    }
    if(req?.headers[`x-api-key`]!==process.env.TEST_SECRET_KEY){
        return res.status(401).json({success :false,message :'Invalid Secret Key'})
    }

    next() // iss 2nd middlware ko as fuction bnaake use krna jyada better rehta dikhney mein bekaar lag rha abhi
    
},(req,res)=>{
    console.log(req?.body);
    
    res.status(200).json({success :true,message :'post test done',})

})
app.use((err,req,res,next)=>{ // see here i made another error catching middlware as Express looks for the nearest error-handling middleware ((err, req, res, next) signature). experss founded here go first here before  errorHandler
    if(!err){ // done this internionlaly ,btw without ! working fine
        return res.status(500).json({flag :"bhgg yha se"})
    }
    //Key Rule in Express : Every middleware must call next(), res.send()/res.json()/res.end(), or return a response.
    //If you do neither, the request hangs ( in Postman).
    // next() // next() is called without passing err, so Express thinks: “Okay, error resolved, continue normal middleware chain.”That means it skips errorHandler, and falls back to Express’ default 404 handler →
// Cannot POST /api/v1/users/register (as HTML, since Express’ default is HTML error page).
  next(err) // forward everything to errorHandler,When forwarding an error, you must pass the error object:
  //next() → express POV : means "no error, continue normal flow."
  //next(err) → express POV : means "still error, pass it to the next error-handling middleware ((err, req, res, next) signature)

})

app.use(errorHandler) // app.use middlware use krney ke liye hota hai mostly and midllware yaani app.use ko koi fucntion chaye hota hai simple ,or express mein koi fuction ke pass 4 params hotety hai (err,req,res,next) ka access hota hai automatcially /since middlware /we made custom middlware function here // errorHandler ko hmesha last mein use kro contrary to app.use(express.json()) at the satrtting so that it can catch error whatver left remians
//errorHandler middleware always catches errors when error thrown anywhere in your Express app.kind of gloval error catcher
// app.use((err,req,res,next)=>{ // yes epress look for ,It then looks for the nearest error-handling middleware ((err, req, res, next) but it found errorHnalder first mo prblm (errorHanlder func/callback/hanlder in this case and from theier we have used return kryword so noext passing wont'be happen )
//     if(err){

//         console.log("11");
//         return  res.status(200).json({flag :1})
//     }
    

// })
export default app

function defaultMiddlware(req,res,next){
    console.log('yo i am a default 1st custom Middlware that runs evverytime before any route final conrtoler or if used as a Application-level middleware ');
    next() // means mera(as a single mine POV middlware) kaam khtm hogya ab next wala run krdo koi koi middlware hai toh or else the final controller
    // passes control to the next middleware or route handler(final handler/conrtroler )

}
// NOTE  : middlwares are nothing but kind of functions/handlers that in between of a route endpint and its coresssping controller to be hit , any validation  or check we can implement like before actual business logic (final controller)like user authenticated hai ki ni and others.
//it will executed first beefore the busisnnes logix,when a particyakr request hits your server endoint
// middlwares has access to the req (request), res (response), and next (a callback that passes control to the next middleware if not any found next middlware simply the bussiness logic/controoler or route handler).
//middlwares can execute any code, modify the request/response objects, or even end the request-response cycle.
//Middleware are functions in Express that process requests before they reach your routes (or before sending responses back).

// express.json() --> parses incoming JSON payloads,express.urlencoded()-->parses URL-encoded bodies,express.static() -→ serves static files : thses are 1.Built-in middleware
//cors ,cookie-parser : thsea are 2.third party midlwaares
//3. Application-level middleware ->.Bound to an Express app instance using app.use() ,eg->app.use(authMiddlware) , app.use(defaultMiddlware) as we used above
//4 .Router-level middleware ->.Works the same as app-level but bound to an express.Router() instance.
/*
const router = express.Router();
router.use((req, res, next) => {
  console.log("Router-level middleware");
  next();
});

*/