const mongoose=require("mongoose");


const URL=process.env.MONGO_URI;

const connectDB=async()=>{
    try {
        await mongoose.connect(URL);
        console.log("mongoDb connected successfully")
    } catch (error) {
        console.log("error",error)
    }
}

module.exports=connectDB;

