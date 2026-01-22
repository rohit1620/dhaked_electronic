require("dotenv").config();

const express=require("express");
const cors=require("cors");
const userRouter=require("./routes/userRouter");
const productRouter=require("./routes/productRouter")
const connectDB= require("./database/db")

const app=express();
app.use(cors())
app.use(express.json())
app.use("/api",userRouter);
app.use("/api",productRouter)

app.get("/",(req,res)=>{
    res.status(200).json({msg:"this is home page"})
})

connectDB().then(()=>{
app.listen(3000,()=>{
    console.log("server running on port 3000")
})
})
