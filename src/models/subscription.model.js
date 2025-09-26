import mongoose,{Schema} from "mongoose";


const subscriptionSchema = new Schema({
    subscriber :{ // the one who is sucsribring // subscriber
        type :Schema.Types.ObjectId,
        ref : 'User',
        required:true
    },
    channel :{ // the one who which subscriber is sucsribring too //subscriberTo
        type :Schema.Types.ObjectId,
        ref : 'User',
        required:true
    },

},{
    timestamps :true
})

export const Subscription =mongoose.model('Subscription',subscriptionSchema)