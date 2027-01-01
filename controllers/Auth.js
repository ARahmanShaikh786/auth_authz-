const bcrypt = require('bcrypt');
const User = require("../models/User");
const jwt = require("jsonwebtoken");
require("dotenv").config();

//signup 
exports.signup = async (req,res) =>{
    console.log("signup invoked")
    try{
        const {name,email,password,role} = req.body;
        //check if user already exist
        const existingUser = await User.findOne({email});
        if(existingUser){
            return res.status(400).json({
                 success: false,
                 message: "User already Exist"
            });
           
        }
        //Secure Password
        let hashedPassword;
        try{
            hashedPassword = await bcrypt.hash(password,10);
        }
        catch(error){
            return res.status(500).json({
                success:false,
                message:"Error in hashing Password",
            });
        }
        //create entry in DB 
        const user = await User.create({
            name,email,password:hashedPassword,role
        })
        return res.status(200).json({
            success:true,
            message:"User Created Successfuly",
        });

    }
    catch(error){
        console.log(error);
        return res.status(500).json({
            success:true,
            message:"User Not Created ,Please try Again",
        });
    } 
}

//login
 exports.login = async (req,res) =>{
    try{
          //data fetch
          const {email,password} = req.body;
          //validation on email and password
          if(!email || !password){
            return res.status(400).json({
                success:false,
                message: "Please fill all details carefully",
            });
          }
          //check for registered user
          let user = await User.findOne({email});
          //if not registered user
          if(!user){
            return res.status(400).json({
                success:false,
                message:"Not a registered user Sign Up please",
            });
          }
          const payload = {
            email:user.email,
            id:user._id,
            role:user.role,
          }
          //verify password and generate a jwt token
          if(await bcrypt.compare(password,user.password)){
            let token = jwt.sign(payload, process.env.JWT_SECRET,{expiresIn:"2h",});
           
            user = user.toObject();
            user.token = token;
            
            user.password = undefined;//user object me se password hta diya
           
            const options = {
                expires: new Date(Date.now() + 3*24*60*60*1000),
                httpOnly:true,
            }
             res.cookie("token",token,options).status(200).json({
                success:true,
                token,
                user,
                message:"User Logged In Successfully",
            });

            /*res.status(200).json({
                success:true,
                token,
                user,
                message:"User Logged In Successfully",
            });*/

            
          }

          else{
              return res.status(400).json({
                success:false,
                message:"Incorrect Password",
              });
          }

    }
    catch(error){
        console.log(error);
        res.status(500).json({
            success:false,
            message:"login failed",
        });
    }
}