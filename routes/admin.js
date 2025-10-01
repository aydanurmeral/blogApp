const express=require("express");
const router=express.Router();
const imageupload=require("../helpers/image-upload");
const adminController =require("../controllers/admin") 
const csrf=require("../middlewares/csrf");
const isAdmin = require("../middlewares/isAdmin");
const isModerator = require("../middlewares/isModerator");

router.get("/blog/delete/:blogid",csrf, isModerator,adminController.get_blog_delete );
router.post("/blog/delete/:blogid",isModerator,adminController.post_blog_delete);



//categories delete

router.get("/category/delete/:categoryid",csrf,isAdmin,adminController.get_category_Delete );

router.post("/category/delete/:categoryid",isAdmin,adminController.post_category_Delete );


router.get("/blog/create",csrf,isModerator,adminController.get_blog_create );

router.post("/categories/remove",isAdmin,adminController.get_category_remove)

router.post("/blog/create",isModerator,csrf,imageupload.upload.single("resim"),adminController.post_blog_create)


router.get("/blogs/:blogid",csrf, isModerator,adminController.get_blog_edit);

router.post("/blogs/:blogid",isModerator,imageupload.upload.single("resim"),adminController.post_blog_edit);


router.get("/blogs",isModerator,adminController.get_blogs );

router.get("/categories", isAdmin,adminController.get_categories);


router.get("/category/create",csrf, isAdmin,adminController.get_category_create);

router.post("/category/create",isAdmin, adminController.post_category_create)


// categories edit
router.get("/categories/:categoryid",csrf,isAdmin, adminController.get_category_edit);


router.post("/categories/:categoryid",isAdmin,adminController.post_category_edit );

router.get("/roles",isAdmin,adminController.get_roles);
router.get("/roles/:roleid",isAdmin,csrf,adminController.get_role_edit);
router.post("/roles/remove",isAdmin,adminController.post_roles_remove);
router.post("/roles/remove",isAdmin,adminController.post_roles_remove);
router.post("/roles/:roleid",isAdmin,adminController.post_role_edit);


router.get("/users",isAdmin,adminController.get_users);
router.get("/users/:userid",isAdmin,csrf,adminController.get_user_edit);
router.post("/users/:userid",isAdmin,adminController.post_user_edit);





module.exports=router;

//Session, sunucuda kullanıcıya özel verilerin tutulduğu ve bu verilerin istemciden gelen benzersiz bir kimlik (genellikle cookie ile) üzerinden ilişkilendirildiği mekanizmadır.
//req.body, POST/PUT gibi isteklerde gönderilen verileri içerir. req.query, URL'deki ? işaretinden sonraki sorgu parametrelerini içerir. req.params, URL yolundaki dinamik kısımları (örneğin /user/:id) içerir.
