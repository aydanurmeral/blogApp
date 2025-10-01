const { DataTypes } = require("sequelize");
const bcrypt=require("bcrypt");
const sequelize = require("../data/db.js");
const { email } = require("../config.js");


const User = sequelize.define("user", {
    fullname: {
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
            notEmpty:{
                msg:"ad soyad girmelisiniz."
            },
            isFullname(value){ //property seviyesinde
                if(value.split(" ").length<2){ //value=fullname
                   throw new Error("Lütfen ad ve soyad bilginizi eksiksiz giriniz.")
            }
        } 
    }
},
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique:{
            args:true,
            msg:"email daha önce alınmış."
        },
        validate:{
            notEmpty:{
                msg:"e mail girmelisiniz."
            },
            isEmail:{
                msg:"e mail olmalıdır"
            }
        }
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false,
        validate:{
            notEmpty:{
                msg:"Parola boş geçilemez."
            },
            len:{
                args:[5,10],
                msg:"Parola 5-10 karakter uzunluğunda olmalıdır."
            }
        }
    },
    resetToken:{
        type:DataTypes.STRING,
        allowNull:true,
    },
    resetTokenExpiration:{
        type:DataTypes.DATE,
        allowNull:true
    }
},
{timestamps:true}); //createdAt updatedAt: 
User.afterValidate(async(user)=>{
    user.password=await bcrypt.hash(user.password,10);
})
module.exports = User;
