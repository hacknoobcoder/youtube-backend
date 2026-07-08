import mongoose from "mongoose";

const likesSchema = new mongoose.Schema({

    likedBy:{
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    content:{
        type : String,
        required : true,
    },
    video :{
        type : mongoose.Schema.Types.ObjectId,
        ref : "Video",
    },
    comments:{
        type : mongoose.Schema.Types.ObjectId,
        ref: "Comment"
    },
    tweets:{
        type : mongoose.Schema.Types.ObjectId,
        ref: "Tweet"
    },
    


},
    {timestamps:true}
)

export const Like = mongoose.model("Like",likesSchema)