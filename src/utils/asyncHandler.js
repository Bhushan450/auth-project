const asyncHandler = (requestHandler)=>{
    return(req,res,next)=>{
        Promise.resolve(requestHandler(req,res,netx)).catch((err)=>next(err))
    }}

    export default asyncHandler