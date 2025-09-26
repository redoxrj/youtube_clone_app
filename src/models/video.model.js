import mongoose,{Schema} from "mongoose";
import mongooseAggregatePaginate from "mongoose-aggregate-paginate-v2";

const videoSchema = new Schema({
    videoFile : { // cloudinary uplaoded url
        type : String,
        required :true
    },
    thumbnail : { // cloudinary uplaoded url
        type : String,
        required :true
    },
    owner : { 
        type : Schema.Types.ObjectId,
        ref : "User",
        required :true
    },
    title : {
        type : String,
        required :true
    },
    description : {
        type : String,
        required :true
    },
    duration : { // from cloudinary uploaded result object
        type : Number,
        required :true
    },
    views : { 
        type : Number,
        default :0
    },
    isPublished : { 
        type : Boolean,
        default :true
    },

},{timestamps :true})

//mongooseAggregatePaginate is used for complex mongo db aggregation queries like $match and etc. aprt from simple regular mongoDb queryies like deleteOne etc.
// true powewrs of mongodb can be unlocked by aggretaion queries/pipeline

videoSchema.plugin(mongooseAggregatePaginate) // now we can write aggration quyeris

export const Video = mongoose.model('Video',videoSchema)