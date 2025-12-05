const express=require('express');
const v1routes=require('./v1');
const v2routes=require('./v2');
const router=express.Router();
router.use('/v1',v1routes);
router.use('/v2',v2routes);
module.exports=
    router;