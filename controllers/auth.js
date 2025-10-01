const User = require("../models/user");
const bcrypt=require("bcrypt");
const emailService=require("../helpers/send-mail");
const config = require("../config");
const ctypto=require("crypto");
const { Op } = require("sequelize");
const { text } = require("stream/consumers");

exports.get_register=async function (req,res,next) {
    try{
        return res.render("auth/register",{
            title:"register"
        })
    }
    catch(err){
        next(err);
    }
}

exports.post_register=async function (req,res,next) {
    const name= req.body.name;
    const email=req.body.email;
    const password=req.body.password;
    try{
        // throw new Error("hata oluştu");
        const newUser=await User.create({
            fullname:name,
            email:email,
            password:password
        });


        emailService.sendMail({
            from:config.email.from,
            to:newUser.email,
            subject:"Hesabınız oluşturuldu.",
            text:"Hesabınız başarılı bir şekilde oluşturulmuştur,tebrikler.",
            })

        req.session.message={text:"Hesabınıza giriş yapabilirsiniz",class:"success"}
        return res.redirect("login");
    }
    catch(err){ 
        let msg="";
        if(err.name=="SequelizeValidationError" || err.name=="SequelizeUniqueConstraintError"){
  
       
        for(let e of err.errors){ //Sequelize gibi bazı kütüphaneler (örneğin Blog.create() sırasında gelen validation hataları) hata nesnesini errors adında bir dizi olarak verir.Bu satır, err.errors dizisindeki her bir hata nesnesini e olarak alır.

    msg+=e.message+ " " } 
    
       return res.render("auth/register",{
            title:"register",
            message:{text:msg,class:"danger"}
        })

  }
  else{
        next(err); // hata middleware zincirini tetikler.
  } 

        }
       
 
}


exports.get_login=async function (req,res,next) {
    const message=req.session.message;
    delete req.session.message;
    try{
        return res.render("auth/login",{
            title:"login",
            message:message,
            csrfToken:req.csrfToken()
        })
    }
    catch(err){
        next(err);
    }
}

exports.post_login=async function (req,res,next) {
    const email=req.body.email;
    const password=req.body.password;
console.log("User:", User);
console.log("User.findOne:", User.findOne);

    try{

        const user=await User.findOne({
            where:{
                email:email
            }
        });


        if(!user){
            return res.render("auth/login",{
            title:"login",
            message:{text:"E mail hatalı",class:"danger"},
            csrfToken: req.csrfToken() 
        });
        }

        //parola kontrolü
        
        const match=await bcrypt.compare(password,user.password);

        if(match){

            // res.cookie("isAuth",1); //key ver(cookie)
            //session:
            const userRoles=await user.getRoles({
                attributes:["rolename"],
                raw:true
            });
            req.session.roles=userRoles.map((role)=>role["rolename"]); // ["admin","moderatör"...]
            req.session.isAuth=true;//session oluşturma.
            req.session.fullname=user.fullname;
//süresiz session id tarayıcı kapandıktan bir süre sonra silinir.
            req.session.userid=user.id;

            const url=req.query.returnUrl || "/";
            return res.redirect(url);
        }
        return res.render("auth/login",{
            title:"login",
            message:{text:"Parola hatalı",class:"danger"},
            csrfToken: req.csrfToken() 

        });

      
    }
    catch(err){
        next(err);
    }
}

exports.get_logout=async function (req,res,next) {
    try{
        await req.session.destroy();
        // res.clearCookie("isAuth"); // logout durumunda tarayıcıdan cookie silme.
        return res.redirect("/account/login")
    }
    catch(err){
        next(err);
    }
}


exports.get_reset=async function (req,res) {
    const message=req.session.message;
    delete req.session.message;
    try{
        return res.render("auth/reset-password",{
            title:"reset password",
            message:message
        })
    }
    catch(err){
        console.log(err)
    }
}


exports.post_reset=async function (req,res) {
    const email=req.body.email;
    try{

        var token=ctypto.randomBytes(32).toString("hex");
        const user=await User.findOne({where:{email:email}});
        if(!user){
             req.session.message={text:"Email Bulunamadı",class:"danger"}
            return res.redirect("reset-password");
        }

        user.resetToken=token;
        user.resetTokenExpiration=Date.now() +(1000*60*60);
        await user.save();

          emailService.sendMail({
            from:config.email.from,
            to:email,
            subject:"Reset Password.",
            html:`
            <p>Parolanızı güncellemek için aşağıdaki linke tıklayın.</p>
            <p>
                <a href="http://localhost:3000/account/new-password/${token}">Parola Sıfırla</a>
            
            </p>
            `
            });

            req.session.message={text:"Parolanızı sıfırlamak için e posta adresinizi kontrol ediniz.",class:"success"}
            res.redirect("login");

    }
    catch(err){
        console.log(err)
    }
}



exports.get_newpassword=async function (req,res) {
    const token=req.params.token;
    try{
        const user=await User.findOne({
            where:{
                resetToken:token,
                resetTokenExpiration: {
                    [Op.gt]:Date.now() //Op.gt → büyüktür (>)
                }
            }
        })
        return res.render("auth/new-password",{
            title:"new password",
            token:token,
            userId:user.id
        });
        
    }
    catch(err){
        console.log(err)
    }
}

exports.post_newpassword=async function (req,res) {
   const token=req.body.token;
   const userId=req.body.userId;
   const newPassword=req.body.password;

    try{

        const user=await User.findOne({
            where:{
                resetToken:token,
                resetTokenExpiration: {
                    [Op.gt]:Date.now() //Op.gt → büyüktür (>)
                },
                id:userId
            }
        })
        user.password=await bcrypt.hash(newPassword,10);
        user.resetToken=null;
        user.resetTokenExpiration=null;
        await user.save();

        req.session.message={text:"Parolanız güncellendi." ,class:"success"};
        return res.redirect("login");
    }
    catch(err){
        console.log(err)
    }
}
//birbirinden farklı süreç içerisinde bilgi taşımak istendiğinde session kullanılabilir.