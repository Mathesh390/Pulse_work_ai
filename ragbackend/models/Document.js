import mongoose from "mongoose"

const documentSchema= new mongoose.Schema({
    userId:{
        type:String,
        required:true,
        index:true
    },
    fileName:{
        type:String,
        required:true
    }

},{timestramp:true});

export default mongoose.model("Documents",documentSchema);