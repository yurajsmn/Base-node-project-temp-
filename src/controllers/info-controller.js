const {StatusCodes}=require('http-status-codes')
const info=(req,res)=>{
    return res.status(StatusCodes.OK).json({
        success:true,
        msg:"API is called",
        error:{},
        data:{},
    })
}
module.exports=info;