import dotenv from 'dotenv'
dotenv.config({path:'./.env'}) // try dotenv.config() at top level as possible start hotety hi taaki nichey level par sabko .env variables ki value mil jaaye
import app from './app.js'
import connectDb from './db/database.js'

//connectDb is an async function.//Any async function returns a promise implicetly, regardless of whether you return explicitly or not in that func.
connectDb() 
.then(()=>{
    console.log('Mongo DB connected Successfully!');
    const port = process.env.PORT || 4001
    app.listen(port,()=>{ // db connect hogya hai toh express app chlao wrna sense ni banta
    console.log(`App listeting on PORT: ${port}`);
})
    
}).catch((error)=>{
    console.log(`DB connect FAILED!`,error);

})










// try {
// console.log("start");
// console.log(fff);

    
// } catch (error) {
//     console.log(error); 
//     // throw error // sambhal ke use krna pdega throw ek baar error thorw kar dia toh uss system pe code hosted fatt jaayega/ruk jaaygea kuch or kaam ni krega phir iske alwas bhi ,code hi kaam ni krega kuvh bhi , that's why majorly use console.log(error) ,erorr aayega bhi tih gracefully handle ho jayega print ho ho jayevga codfe kaam krta rhgea baaki but code phatega ni/rukega ni sbke liye as a whole
    
    
// }