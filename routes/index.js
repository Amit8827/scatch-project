const express = require ("express");
const productModel = require("../models/product-model");
// const router = require("./ownersRouter");
// const app = express();
const router = express.Router();
const isLoggedIn = require("../middlewares/isLoggedin");
const userModel = require("../models/user-model");

router.get("/" , function(req , res){
    let error = req.flash("error");
     res.render("index" , {error , loggedIn: false})
})
router.get("/shop" , isLoggedIn ,  async function(req , res){
    let products = await productModel.find();
  let success=  req.flash("success" );
    console.log(products)

    res.render("shop",{products , success});
})
router.get("/addtocart/:productid" , isLoggedIn ,  async function(req , res){
let user=  await userModel.findOne({email: req.user.email});
user.cart.push(req.params.productid);
 await user.save();
 req.flash("success" , "Added to cart");
 res.redirect("/shop")
})

// router.get("/removefromcart/:id", isLoggedIn, async function(req,res){

// let user = await userModel.findOne({email:req.user.email});

// user.cart.pull(req.params.id);   // remove product id from cart

// await user.save();

// req.flash("success","Item removed from cart");

// res.redirect("/cart");

// });

router.get("/cart" , isLoggedIn ,  async function(req , res){
  let user = await userModel.findOne({email: req.user.email}).populate("cart");
  let finalbill = 0;

user.cart.forEach(function(product){
 finalbill += (Number(product.price) - Number(product.discount));
});

finalbill += 20; // platform fee
//  const finalbill = (Number(user.cart[0].price)+20)-Number(user.cart[0].discount)

  console.log(user.cart);
    res.render("cart" , {user , finalbill});
    // console.log(user.cart);
})



module.exports = router ;