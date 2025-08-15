const express= require('express');
const Upload =require('../Middleware/Upload');
const { Adbanner, GetAdbanner } = require('../Controllers/AdController');
const router=express.Router();

router.post('/upload/adbanner',Upload.single('adbanner'),Adbanner);
router.get('/get/adbanner',GetAdbanner);
module.exports=router;