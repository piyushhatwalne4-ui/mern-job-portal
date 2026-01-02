import '../models/connection.js';
import jwt from 'jsonwebtoken';
import rs from 'randomstring';

import userSchemaModel from '../models/user.model.js';

//-----------------Insertion Api----------------------------
export var save =async (req,res) =>{
    try{
      let userList = await userSchemaModel.find();
      // console.log(userList);
      let len =userList.length;
      //console.log(len);
      let _id = len==0?1:userList[len-1]._id+1;
      var userDetail = req.body;
    userDetail =  {...userDetail,_id:_id,role:"user",status:0,info:Date()};
    //console.log(userDetail);
    await userSchemaModel.create(userDetail);
    res.status(200).json({"msg":"user register succesfully"});
    }
    catch(err)
    {
        res.status(500).json({"msg":"user not register succesfully"});
        console.log(err);
    }
}
//-----------------Login Api----------------------------
export var login =async(req,res)=>{
  try{ 
  var userDetail = {...req.body,status:1};
   //console.log(userDetail);
  var userList=await userSchemaModel.findOne(userDetail);
  //console.log(userList);
  if(userList)
  {
    //console.log("hi if");
    const payload ={"email":userList.email};
    const key  = rs.generate(); 
    const token = jwt.sign(payload,key);
    res.status(200).json({"status":true,"token":token,"userList":userList});
  } 
  else
  {
    //console.log("hi else");
    res.status(200).json({"status":false, "msg":"Invalid email or password"});
  }
 }
 catch(err)
 {
  res.status(500).json({"msg":"server error "});
 }
}

//--------------fetch Api --------------------------
export var fetch  = async(req,res)=>{
  try
  {
    let condition = req.query;
    //console.log(condition);
   let userDetail = await userSchemaModel.find(condition);
    //console.log(userDetail);
    if(userDetail.length>0)
    {
      res.status(201).json(userDetail);
    } 
    else
    {
      res.status(404).json({"error":"record not found"});
    } 
  }
  catch(err)
  {
    res.status(500).json({"msg":"server error "});
  }
}
//----------------update api---------------------
export var update =async(req,res)=>{
  const condition =  req.query;
  console.log(condition);
  const updteDetails = req.body;
  const userDetail = await userSchemaModel.find(condition);

  if(userDetail.length>0)
 {
     const update_userDetail = await userSchemaModel.updateMany(condition,{$set:updteDetails});
     if(update_userDetail)
        res.status(200).json({"msg":"user details updated sccessfully"})
      else
       res.status(500).json({"msg":"user details not updated successfully"});
 }
 else
    res.status(404).json({"msg":"user not found"});
}
//----------------delete api---------------------
export var deleteUser =async(req,res)=>{
  const condition =  req.query;
  const userDetail = await userSchemaModel.find(condition);
  if(userDetail.length>0)
 {
     const delete_userDetail = await userSchemaModel.deleteMany(condition);
     if(delete_userDetail)
        res.status(200).json({"msg":"user details delete sccessfully"})
      else
       res.status(500).json({"msg":"user details not delete successfully"});
 }
 else
    res.status(404).json({"msg":"user not found"});
}