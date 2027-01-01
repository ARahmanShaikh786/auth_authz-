
const express = require('express');
const router = express.Router();
const User = require("../models/User");

const{login, signup } = require("../controllers/Auth");
const {auth,isStudent,isAdmin} = require("../middlewares/auth");
router.post("/login",login)
router.post("/signup", signup);

router.get("/test", auth,(req,res)=>{
    res.json({
        success:true,
        message:"Welcome to test Protected route",
    });
})

//protected route 
router.get("/student", auth, isStudent,(req,res)=>{
    res.json({
        success:true,
        message:"Welcome to Student Protected route",
    });
})

router.get("/admin", auth, isAdmin,(req,res)=>{
    res.json({
        success:true,
        message:"Welcome to Admin Protected route",
    });
})

router.get("/getEmail", auth,  async(req,res) => {
    try{
           const id = req.user.id;
           console.log("ID",id);
           const user = await User.findById(id);
           res.status(200).json({
            success:true,
            user:user,
            message:"User Found Successfully",
           });

           
      
    }catch(error){
            res.status(500).json({
                success:false,
                message: "User not found"
            })
    }
       
});

module.exports = router;
