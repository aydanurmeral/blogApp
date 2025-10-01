module.exports=(req,res,next)=>{
    res.locals.csrfToken=req.csrfToken(); //Bu satır, token’ı res.locals içine kaydeder.
    next();
}