const express = require("express");
const router = express.Router() ;

const ownerModel = require("../models/owner-model");

router.get("/admin" , function(req , res){
    // res.render("createproducts");
    res.render("createproducts",{success: req.flash("success")});
})
console.log(process.env.NODE_ENV);

if(process.env.NODE_ENV === "development"){
    router.post("/create" , async function(req , res){
    //   res.send("it is working")  
let owners = await ownerModel.find();
if(owners.length > 0) {
    return res.status(503).send("you don't  have permisssion to create a new owner")
}

console.log("BODY:", req.body);
let { fullname, email, password}= req.body
 let createdOwner = await ownerModel.create({
      fullname,
      email,
      password,
    //   gstin 
 })
res.status(201).send(createdOwner)
    })
};


module.exports = router ;
