const express= require('express');
const Upload=require("../Middleware/Upload")
const {UserData,GetUserData}=require("../Controllers/UserDataController")
const router=express.Router();

router.post('/upload/user',Upload.single('adbanner'),UserData);
router.get('/get/:identifier/user',GetUserData);
module.exports=router;