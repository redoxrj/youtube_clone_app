import mongoose from "mongoose";

const connectDb =async()=>{ // async func always returns promise implicetly
    try {
    //    console.log(process.env.MONGODB_URI);
    //    console.log(process.env.DB_NAME); // MongoDB will implicitly create the database and collection the first time you insert a document not right now.
       // never use @(speecial chacter) in your mongo db password
        const result = await mongoose.connect(`${process.env.MONGODB_URI}/${process.env.DB_NAME}`)
        // console.log(result?.connection?.host);
        // console.log('Mongo DB connected Successfully');
        
    } catch (error) {
        // console.log(error);
        throw error
        
        
    }

}

export default connectDb