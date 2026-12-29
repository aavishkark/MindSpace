const {userModel}=require('../Model/users.model')
const express=require('express')
const userRouter=express.Router()
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

userRouter.post('/register',async(req,res)=>{
    const {name,email,password}=req.body
    try {
        const existingUser=await userModel.findOne({email})
        if(existingUser){
            return res.status(400).send({"msg":"User already exists"})
        }
        else{
            bcrypt.hash(password,5,async(err,hash)=>{
                if(err){
                    res.status(400).send({"msg":"Something went wrong"})
                }
                else{
                    const user=new userModel({name,email,password:hash})
                    await user.save()
                    res.status(200).send({"msg":"User registered successfully"})
                }
            })
        }
    } catch (error) {
        res.status(400).send({"msg":"Something went wrong"})
    }
})

userRouter.post('/login',async(req,res)=>{
    const {email,password}=req.body
    try {
        const user=await userModel.findOne({email})
        if(!user){
            return res.status(400).send({"msg":"User does not exist"})
        }
        else{
            bcrypt.compare(password,user.password,(err,result)=>{
                if(err){
                    res.status(400).send({"msg":"Something went wrong"})
                }
                else if(result){
                    const token=jwt.sign({userId:user._id},process.env.JWT_SECRET,{expiresIn:'1h'})
                    res.status(200).send({"msg":"Login successful","token":token})
                }
                else{
                    res.status(400).send({"msg":"Invalid credentials"})
                }
            })
        }
    } catch (error) {
        res.status(400).send({"msg":"Something went wrong"})
    }
})