const express =require("express");
const router= express.Router();
const CryptoJS = require("crypto-js");
const jwt =require("jsonwebtoken");
const User =require("../models/User");
const dotenv =require("dotenv");

dotenv.config();

//REGISTATION

router.post("/register",(req,res)=> {
  const newUser =User ({
    fullname:req.body.fullname,
    email:req.body.email,
    age:req.body.age,
    country:req.body.country,
    address:req.body.address,
    password:CryptoJS.AES.encrypt(
        req.body.password,
        process.env,PASS
    ).toString()
  })
})


//LOGIN
router.post("/login", (req ,res)=>{

})


module.exports = router;
