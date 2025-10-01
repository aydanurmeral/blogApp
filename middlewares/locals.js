module.exports=function(req,res,next){
    res.locals.isAuth= req.session.isAuth;//bütün ejs dosyaları içersiide ulaşılabilir durumda.
    res.locals.fullname=req.session.fullname;


    res.locals.isAdmin=req.session.roles ? req.session.roles.includes("admin") : false
    res.locals.isModerator=req.session.roles ? req.session.roles.includes("moderator") : false


    next();
}