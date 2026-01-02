import mongoose from "mongoose";

const url = "mongodb://localhost:27017/JobPortal";

mongoose.connect(url).then(()=>{
    console.log("DataBase Connected Sucessfully");
}).catch((err)=>{
  console.log("connetion failed ",err);
});