const express= require('express');
const{Cart,GetCart}=require("../Controllers/CartController")
const router=express.Router();

router.post('/upload/cart',Cart);
router.get('/get/cart',GetCart);
module.exports = router;