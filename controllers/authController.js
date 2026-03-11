const userModel = require("../models/user-model")
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
// const { generateToken }  = require("../utils/generateToken")
const { generatetoken }  = require ("../utils/generatetoken");

module.exports.registerUser  =  async function(req , res){
    try{
    let {email, password , fullname} = req.body;

  let user = await  userModel.findOne({email: email})
  if(user) return res.status(401).send("you have already account , please login.");

    bcrypt.genSalt(10 , function(err, salt){
        bcrypt.hash(password , salt , async function(err , hash){
            if(err) return res.send(err.message);
            else {
      let user =   await userModel.create({
        fullname , 
        password: hash ,
        email,
    }) ;
    // res.send(user);
    // let token = jwt.sign({email, id: user._id}, "ammmmm" );
   let token = generatetoken(user)
    res.cookie("token" , token)
    res.send("user created sucessfully");
            }

        });

    });
}
catch(err){
    res.send(err.message);
    
}

}

module.exports.loginUser = async function (req ,res) {
 let {email ,password} = req.body ;

 let user = await userModel.findOne({email: email});
 if(!user) return res.send("email or password incorrect");

 bcrypt.compare(password , user.password , function(err, result){

    if(result){
    let token =    generatetoken(user);
    res.cookie("token" , token);
    res.redirect("/shop")
    }
    else{
        return res.send("email or password incorrect");
    }
  
 })

};
module.exports.logout = async function (req, res){
    res.cookie("token" ,"");
    res.redirect("/");

}