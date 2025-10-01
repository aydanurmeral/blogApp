const { Sequelize } = require("sequelize"); // ✅ Sequelize’u import et
const config = require("../config");

const sequelize = new Sequelize(
  config.db.database,
  config.db.user,
  config.db.password,
  {
    dialect: "mysql",
    host: config.db.host,
    define: { timestamps: false }
  }
);

async function connect() {
    try {
        await sequelize.authenticate();
        console.log("mysql server bağlantısı yapıldı.");
    } catch(err) {
        console.log("Bağlantı hatası", err);
    }
}

connect();

module.exports = sequelize;


// //Promise: .then() / .catch() ile işlemi yönetirsin.
// //Async/Await: async fonksiyon içinde await ile sonucu bekler, daha temiz kod yazarsın.module.exports=sequelize;