// express modülleri
const express = require("express");
const app = express();

const cookieParser = require("cookie-parser");
const session = require('express-session');
const SequelizeStore = require("connect-session-sequelize")(session.Store);
const csurf = require("csurf");

// node modules
const path = require("path");

// Route'lar
const userRoutes = require("./routes/user");
const adminRoutes = require("./routes/admin");
const authRoutes = require("./routes/auth");

// custom modules
const sequelize = require("./data/db");
const dummyData = require("./data/dummy-data");
const locals = require("./middlewares/locals");
const log = require("./middlewares/log");
const error = require("./middlewares/error-handling");

// template engine
app.set("view engine", "ejs");

// models
const Category = require("./models/category");
const Blog = require("./models/blog");
const User = require("./models/user");
const Role = require("./models/role");

// middleware
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(session({
    secret: "hello world",
    resave: false,
    saveUninitialized: false,
    cookie: { maxAge: 1000 * 60 * 60 * 24 },
    store: new SequelizeStore({ db: sequelize })
}));

app.use(locals);
app.use(csurf());

// Static dosyalar
app.use("/libs", express.static(path.join(__dirname, "node_modules")));
app.use("/static", express.static(path.join(__dirname, "public")));

// Route'lar
app.use("/admin", adminRoutes);
app.use("/account", authRoutes);
app.use(userRoutes);

// 404
app.use("*", (req, res) => {
    res.status(404).render("error/404", { title: "not found" });
});

app.use(log);
app.use(error);

// Model ilişkileri
Blog.belongsTo(User, { foreignKey: { allowNull: true } });
User.hasMany(Blog);

Blog.belongsToMany(Category, { through: "blogCategories" });
Category.belongsToMany(Blog, { through: "blogCategories" });

Role.belongsToMany(User, { through: "userRoles" });
User.belongsToMany(Role, { through: "userRoles" });


(async () => {
    try {
        // force: true = tüm tablolar silinir ve yeniden oluşturulur
        await sequelize.sync({ force: true });

        await dummyData();

        console.log("Tüm tablolar sıfırlandı ve dummy veriler eklendi.");

        // başlat
        app.listen(3000, function () {
            console.log("Server is running on port 3000");
        });

    } catch (err) {
        console.error("Veritabanı hatası:", err);
    }
})();
