const express = require("express");
const router = express.Router();
const userController= require ("../controllers/user");


router.get("/blogs/category/:slug",userController.blog_list);

router.get("/blogs/:slug",userController.blogs_details );

router.get("/blogs", userController.blog_list);

router.get("/", userController.index);
 
module.exports = router;


// router.use("/blogs", function(req, res) {
//     const approvedBlogs = data.blogs.filter(b => b.onay);

//     const dataWithExtras = {
//         ...data,
//         blogs: approvedBlogs, // sadece onaylıları gönderiyoruz
//         hasPagination: approvedBlogs.length > 3
//     };

//     res.render("users/blogs", dataWithExtras);
// });
// <% if (hasPagination) { %>
//     <!-- pagination HTML burada -->
// <% } %>
