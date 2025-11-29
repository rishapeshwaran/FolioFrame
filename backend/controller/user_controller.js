const User = require('../model/user_model')
const bcrypt = require('bcryptjs')

exports.registerUser = async (req,res)=>{
    try{
        const {username,password,gmail} = req.body;
        console.log(req.body);
        const emailExists = await User.findOne({gmail})
        if(emailExists)
            return res.status(200).json({message:"Gmail already exists"})
        const existingUser = await User.findOne({username});
        if(existingUser){
            res.status(200).json({message:"UserName already exists",});
        }
        else{
            const hashPassword = await bcrypt.hash(password,10);
            const newUser = new User({
                username,
                password:hashPassword,
                gmail,
                isactive:true
            });
            
            await newUser.save();
            res.status(201).json({message:'User registered successfully',user:newUser});
        }
    }
    catch(error){
        res.status(500).json({message:'Error registering user',error:error.message})
    }
}

exports.loginUser =async (req,res)=>{
    try{
        const {username,password} = req.body;
        
        existingUser = await User.findOne({username});
        if(!existingUser){
            return res.status(200).json({message:'User not found'});
        }
        else{
            const isMatch = await bcrypt.compare(password,existingUser.password);
            if(!isMatch){
                return res.status(200).json({message:"Invalid credentials"})
            }
            res.status(200).json({message:'Login Successful',user:existingUser})
        }
    }
    catch(error){
        res.status(500).json({message:"Error Login in to user",error:error.message})
    }
}
exports.checkUser = async (req,res)=>{
    const{gmail} = req.body;
    try{
        existingUser = await User.findOne({gmail})
        if(!existingUser){
            return res.status(200).json({message:"new user"});
        }
        else{
            return res.status(200).json({message:"existing user"});
        }
    }
    catch(err){
        res.status(404).json({message:"Error"})
    }
}