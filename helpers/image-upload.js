const multer = require("multer");
const path = require("path");

const storage = multer.diskStorage({
    destination: function(req, file, cb) {
        // Dosyaların kaydedileceği klasör
        cb(null, './public/images/');
    },
    filename: function(req, file, cb) {
        const name = path.parse(file.originalname).name;
        const ext = path.extname(file.originalname);
        cb(null, name + "-" + Date.now() + ext);
    }
});

const upload = multer({
    storage: storage
});

module.exports.upload = upload;
