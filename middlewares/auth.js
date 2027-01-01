//auth,isStudent,isAdmin

const jwt = require("jsonwebtoken");
require("dotenv").config();

exports.auth = (req,res,next) =>{
   try{
        console.log("cookie", req.cookies.token);
        console.log("body", req.body.token);
       // console.log("header",  req.header("Authorization"));
       //extract jwt token
       //req.cookies.token
       const token = req.body.token || req.cookies.token || req.header("Authorization").replace("Bearer ","");

       if(!token){
        return res.status(401).json({
            success: false,
            message: "Token is missing",
        });
       }
       //verify token
       try{
        const decode = jwt.verify(token,process.env.JWT_SECRET);
        console.log(decode);

        req.user = decode; // insert token in req body
       }catch(error){
            return res.status(401).json({
            success: false,
            message: "Token is invalid",
        });
       }
       next();
   }catch(error){
        return res.status(401).json({
            success: false,
            message: "Something Went Wrong while Verifying User",
        });
   }
   

}

exports.isStudent = (req,res,next) =>{
    try{
       if(req.user.role !== "Student"){
          return res.status(401).json({
            success: false,
            message: "This is protected route for Students",
        });
       }  
       next();
    }
    
    catch(error){
         return res.status(500).json({
            success: false,
            message: "User role can not be verified",
        });
    }
}

exports.isAdmin = (req,res,next) =>{
    try{
       if(req.user.role !== "Admin"){
          return res.status(401).json({
            success: false,
            message: "This is protected route for admin",
        });
       }  
       next();
    }
    
    catch(error){
         return res.status(500).json({
            success: false,
            message: "User role can not be verified",
        });
    }
}