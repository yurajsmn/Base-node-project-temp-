const express=require('express');
const {serverConfig,logger}=require('./config');
const app=express();
const apiRoutes=require('./routes')

app.use('/api',apiRoutes);

app.listen(serverConfig.PORT,()=>{
    console.log(`Successfully started the server on Port : ${serverConfig.PORT}`);
})
