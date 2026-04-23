import mongoose from "mongoose";

const productSchema=new mongoose.Schema({
     productname:String,
     productcat:String,
     productprice:Number,
     createdby:{type:String, default:"Admin"},
     updatedby:{type:String, default:"Admin"}
    },{timestamps:true})

    const addingModle = mongoose.model("authdata",productSchema)

 export default addingModle;   