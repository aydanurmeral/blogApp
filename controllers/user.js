const Blog = require("../models/blog");
const Category = require("../models/category");

const { Op } = require("sequelize");


exports.blogs_details = async function(req, res) {
    const slug = req.params.slug;
    try {
        const blog = await Blog.findOne({
            where: {
                url:slug
            },
            raw: true
        });

        if(blog) {
            return res.render("users/blog-details", {
                title: blog.baslik,
                blog: blog
            });
        }
        res.redirect("/404");
    }
    catch(err) {
        console.log(err);
    }
}

exports.blog_list = async function(req, res) {
    const size=3;
    const {page=0}= req.query;//default 0
    const slug=req.params.slug;
    try {
        const {rows,count} = await Blog.findAndCountAll({ 
            where: {onay: {[Op.eq]: true // onay=1 
                }                
            },
            raw: true,
            include:slug ? {model:Category , where:{url:slug}} : null,
            limit:size,
            offset:page*size //ötelemek,
            //0*5 => 0 , 1*5=> 5
        });
        {rows ,count}
        const categories = await Category.findAll({ raw: true });

        res.render("users/blogs", {
            title: "Tüm Kurslar",
            blogs: rows,
            totalItems:count,
            totalPages:Math.ceil(count/size),
            currentPage:page,
            categories: categories,
            selectedCategory: slug
        })
    }
    catch(err) {
        console.log(err);
    }
}

exports.index = async function(req, res) {
    console.log(req.cookies);
        try {
        const blogs = await Blog.findAll({
            where: {
                [Op.and]: [
                    { anasayfa: true },
                    { onay: true }
                ]
            },
            raw: true
        });
        const categories = await Category.findAll({ raw: true });

        res.render("users/index", {
            title: "Popüler Kurslar",
            blogs: blogs,
            categories: categories,
            selectedCategory: null
        })
    }
    catch(err) {
        console.log(err);
    }
}