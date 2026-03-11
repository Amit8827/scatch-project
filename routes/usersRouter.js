const express = require("express");
const router = express.Router() ;
const userModel = require("../models/user-model")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// const { generateToken }  = require("../utils/generateToken")
const { generatetoken }  = require ("../utils/generatetoken");
const {registerUser , loginUser , logout} = require("../controllers/authController")
const isLoggedin = require("../middlewares/isLoggedin");
router.get("/" , function(req , res){
    res.send("hey");
});

router.post("/register" , registerUser );

router.post ("/login" , loginUser);

router.get("/logout" , logout)
   
module.exports = router ;