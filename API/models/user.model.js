import mongoose from "mongoose";

const userSchema =new mongoose.Schema(
    {
        _id:Number,
         name:{
            type:String,
            required:[true,'Name is requried'],
            trim:true,
            lowercase:true
         },
         email:{
            type:String,
            required:[true,'email is required'],
            unique:true,
            trim:true,
            lowercase:true
         },
         password:{
            type:String,
            required:[true,'pssword is required'],
            trim:true,
            maxlength:10,
            minlength:5
         },
         address:{
            type:String,
            required:[true,'address is require'],
            trim:true, 
            lowercase:true
         },
         city:{
            type:String,
            required:[true,'City is require'],
            trim:true, 
            lowercase:true
         },
         mobile:{
            type:String,
            required:[true,'mobile is require'],
            trim:true, 
            lowercase:true
         },
         gender:{
            type:String,
            required:[true,'gender is require'],
            trim:true, 
            lowercase:true
         },
         role:{
            type:String,
            default:"user"
         },
         status:{
            type:Number,
            default:0
         },
         info:String
      },
      {
        timestamps:true
      }

 )

 //create and export
 const userSchemaModel= mongoose.model('user_collection',userSchema);

export default userSchemaModel;