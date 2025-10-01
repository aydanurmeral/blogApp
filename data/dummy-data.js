const Category = require("../models/category");
const Blog = require("../models/blog");
const slugFiled = require("../helpers/slugfield");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const Role = require("../models/role");
async function populate() {
  const count = await Category.count();
  if (count == 0) {
    const categories = await Category.bulkCreate([
      { name: "Mobil Geliştirme", url: slugFiled("Mobil Geliştirme") },
      { name: "Web Geliştirme", url: slugFiled("Web Geliştirme") },
      { name: "Programlama", url: slugFiled("Programlama") },
    ]);

    const users = await User.bulkCreate([
      {
        fullname: "Ali Yılmaz",
        email: "ali@example.com",
        password: await bcrypt.hash("12345", 10),
      },
      {
        fullname: "Ayda Meral",
        email: "ayda@example.com",
        password: await bcrypt.hash("12345", 10),
      },
      {
        fullname: "Ada Bilgi",
        email: "ada@example.com",
        password: await bcrypt.hash("12345", 10),
      },
      {
        fullname: "Yiğit Bilgi",
        email: "yigit@example.com",
        password: await bcrypt.hash("12345", 10),
      },
      {
        fullname: "Ahmet Yılmaz",
        email: "ahmet@example.com",
        password: await bcrypt.hash("12345", 10),
      },
    ]);

    const blogs = await Blog.bulkCreate([
      {
        baslik: "Komple Uygulamalı Web Geliştirme Eğitimi",
        url: slugFiled("Komple Uygulamalı Web Geliştirme Eğitimi"),
        altbaslik:
          "Sıfırdan ileri seviyeye 'Web Geliştirme': Html, Css, Sass, Flexbox, Bootstrap, Javascript, Angular, JQuery, Asp.Net Mvc&Core Mvc",
        aciklama:
          "Web geliştirme komple bir web sitesinin hem web tasarım (html,css,javascript), hem de web programlama (asp.net mvc) konularının kullanılarak geliştirilmesidir. Sadece html css kullanarak statik bir site tasarlayabiliriz ancak işin içine bir web programlama dilini de katarsak dinamik bir web uygulaması geliştirmiş oluruz. ",
        resim: "1.jpeg",
        anasayfa: true,
        onay: true,
        userId: 2,
      },
      {
        baslik: "Python ile Sıfırdan İleri Seviye Python Programlama",
        url: slugFiled("Python ile Sıfırdan İleri Seviye Python Programlama"),
        altbaslik:
          "Sıfırdan İleri Seviye Python Dersleri.Veritabanı,Veri Analizi,Bot Yazımı,Web Geliştirme(Django)",
        aciklama:
          "Python, son zamanların en popüler programlama dili haline geldi. Python' ın bu kadar popüler olmasındaki sebep şüphesiz öğrenmesi kolay bir yazılım dili olmasıdır.Python programlamanın popülerliğinden dolayı bir çok yazılımcı ve firma python için kütüphaneler oluşturup python kütüphane havuzunda paylaşmaktadır. Dolayısıyla python dünyasına giriş yaptığımızda işlerimizi kolaylaştıracak bazı imkanlara sahip oluyoruz.",
        resim: "2.jpeg",
        anasayfa: true,
        onay: true,
        categoryId: 1,
        userId: 2,
      },
      {
        baslik: "Sıfırdan İleri Seviye Modern Javascript Dersleri ES7+",
        url: slugFiled("Sıfırdan İleri Seviye Modern Javascript Dersleri ES7+"),
        altbaslik:
          "Modern javascript dersleri ile (ES6 & ES7+) Nodejs, Angular, React ve VueJs için sağlam bir temel oluşturun.",
        aciklama:
          "Javascript son zamanlarda en popüler diller arasında yerini aldı hatta Javascript listenin en başında diyebiliriz. Peki son zamanlarda bu kadar popüler hale gelen Javascript nedir? Çoğu web geliştirici için Javascript sadece tarayıcıda yani client tarafında çalışan ve html içeriklerini hareketli hale getiren bir script dili olarak biliniyor. Web sitemize eklediğimiz bir resim galerisi, bir butona tıkladığımızda bir pop-up kutusunun açılması gibi html içeriklerini hareketli hale getiren ve yıllardır kullandığımız programlama dili tabi ki Javascript. Bu yönüyle Javascript'i yıllardır zaten kullanmaktayız. Ancak son zamanlarda Javascript'i bu kadar popüler yapan neden nedir?",
        resim: "3.jpeg",
        anasayfa: true,
        onay: true,
        userId: 2,
      },
      {
        baslik: "Node.js ile Sıfırdan İleri Seviye Web Geliştirme",
        url: slugFiled("Node.js ile Sıfırdan İleri Seviye Web Geliştirme"),
        altbaslik:
          "Node.js ile sıfırdan ileri seviye dinamik web uygulaması geliştirmeyi öğren.",
        aciklama:
          "En popüler programlama dili olan Javascript programlama dilini artık Node.js sayesinde server tabanlı bir dil olarak kullanabilirsin.Kurs sonunda sadece Javascript programlama dilini kullanarak Fullstack bir web geliştirici olmak istiyorsan hemen kursa katılmalısın!Üstelik 30 gün iade garantisiyle!Kursumuz piyasadaki en popüler ve en güncel Node.js kursudur.Javascript tartışmasız günümüzdeki en popüler programlama dilidir çünkü her web uygulaması mutlaka Javascript içerir.Eğer temel düzeyde Javascript biliyorsan artık mevcut Javascript programlama bilginle Node.js öğrenip kolaylıkla dinamik web uygulaması geliştirmeye başlayabilirsin.",
        resim: "4.jpeg",
        anasayfa: true,
        onay: true,
        userId: 3,
      },
      {
        baslik: "Node.js ile Sıfırdan İleri Seviye Web Geliştirme",
        url: slugFiled("Node.js ile Sıfırdan İleri Seviye Web Geliştirme"),
        altbaslik:
          "Node.js ile sıfırdan ileri seviye dinamik web uygulaması geliştirmeyi öğren.",
        aciklama:
          "En popüler programlama dili olan Javascript programlama dilini artık Node.js sayesinde server tabanlı bir dil olarak kullanabilirsin.Kurs sonunda sadece Javascript programlama dilini kullanarak Fullstack bir web geliştirici olmak istiyorsan hemen kursa katılmalısın!Üstelik 30 gün iade garantisiyle!Kursumuz piyasadaki en popüler ve en güncel Node.js kursudur.Javascript tartışmasız günümüzdeki en popüler programlama dilidir çünkü her web uygulaması mutlaka Javascript içerir.Eğer temel düzeyde Javascript biliyorsan artık mevcut Javascript programlama bilginle Node.js öğrenip kolaylıkla dinamik web uygulaması geliştirmeye başlayabilirsin.",
        resim: "4.jpeg",
        anasayfa: true,
        onay: true,
        userId: 3,
      },
      {
        baslik: "Node.js ile Sıfırdan İleri Seviye Web Geliştirme",
        url: slugFiled("Node.js ile Sıfırdan İleri Seviye Web Geliştirme"),
        altbaslik:
          "Node.js ile sıfırdan ileri seviye dinamik web uygulaması geliştirmeyi öğren.",
        aciklama:
          "En popüler programlama dili olan Javascript programlama dilini artık Node.js sayesinde server tabanlı bir dil olarak kullanabilirsin.Kurs sonunda sadece Javascript programlama dilini kullanarak Fullstack bir web geliştirici olmak istiyorsan hemen kursa katılmalısın!Üstelik 30 gün iade garantisiyle!Kursumuz piyasadaki en popüler ve en güncel Node.js kursudur.Javascript tartışmasız günümüzdeki en popüler programlama dilidir çünkü her web uygulaması mutlaka Javascript içerir.Eğer temel düzeyde Javascript biliyorsan artık mevcut Javascript programlama bilginle Node.js öğrenip kolaylıkla dinamik web uygulaması geliştirmeye başlayabilirsin.",
        resim: "4.jpeg",
        anasayfa: true,
        onay: true,
        userId: 3,
      },
      {
        baslik: "Node.js ile Sıfırdan İleri Seviye Web Geliştirme",
        url: slugFiled("Node.js ile Sıfırdan İleri Seviye Web Geliştirme"),
        altbaslik:
          "Node.js ile sıfırdan ileri seviye dinamik web uygulaması geliştirmeyi öğren.",
        aciklama:
          "En popüler programlama dili olan Javascript programlama dilini artık Node.js sayesinde server tabanlı bir dil olarak kullanabilirsin.Kurs sonunda sadece Javascript programlama dilini kullanarak Fullstack bir web geliştirici olmak istiyorsan hemen kursa katılmalısın!Üstelik 30 gün iade garantisiyle!Kursumuz piyasadaki en popüler ve en güncel Node.js kursudur.Javascript tartışmasız günümüzdeki en popüler programlama dilidir çünkü her web uygulaması mutlaka Javascript içerir.Eğer temel düzeyde Javascript biliyorsan artık mevcut Javascript programlama bilginle Node.js öğrenip kolaylıkla dinamik web uygulaması geliştirmeye başlayabilirsin.",
        resim: "4.jpeg",
        anasayfa: true,
        onay: true,
        userId: 3,
      },
      {
        baslik: "Node.js ile Sıfırdan İleri Seviye Web Geliştirme",
        url: slugFiled("Node.js ile Sıfırdan İleri Seviye Web Geliştirme"),
        altbaslik:
          "Node.js ile sıfırdan ileri seviye dinamik web uygulaması geliştirmeyi öğren.",
        aciklama:
          "En popüler programlama dili olan Javascript programlama dilini artık Node.js sayesinde server tabanlı bir dil olarak kullanabilirsin.Kurs sonunda sadece Javascript programlama dilini kullanarak Fullstack bir web geliştirici olmak istiyorsan hemen kursa katılmalısın!Üstelik 30 gün iade garantisiyle!Kursumuz piyasadaki en popüler ve en güncel Node.js kursudur.Javascript tartışmasız günümüzdeki en popüler programlama dilidir çünkü her web uygulaması mutlaka Javascript içerir.Eğer temel düzeyde Javascript biliyorsan artık mevcut Javascript programlama bilginle Node.js öğrenip kolaylıkla dinamik web uygulaması geliştirmeye başlayabilirsin.",
        resim: "4.jpeg",
        anasayfa: true,
        onay: true,
        userId: 3,
      },
      {
        baslik: "Node.js ile Sıfırdan İleri Seviye Web Geliştirme",
        url: slugFiled("Node.js ile Sıfırdan İleri Seviye Web Geliştirme"),
        altbaslik:
          "Node.js ile sıfırdan ileri seviye dinamik web uygulaması geliştirmeyi öğren.",
        aciklama:
          "En popüler programlama dili olan Javascript programlama dilini artık Node.js sayesinde server tabanlı bir dil olarak kullanabilirsin.Kurs sonunda sadece Javascript programlama dilini kullanarak Fullstack bir web geliştirici olmak istiyorsan hemen kursa katılmalısın!Üstelik 30 gün iade garantisiyle!Kursumuz piyasadaki en popüler ve en güncel Node.js kursudur.Javascript tartışmasız günümüzdeki en popüler programlama dilidir çünkü her web uygulaması mutlaka Javascript içerir.Eğer temel düzeyde Javascript biliyorsan artık mevcut Javascript programlama bilginle Node.js öğrenip kolaylıkla dinamik web uygulaması geliştirmeye başlayabilirsin.",
        resim: "4.jpeg",
        anasayfa: true,
        onay: true,
        userId: 3,
      },
    ]);

    const roles = await Role.bulkCreate([
      { rolename: "admin" },
      { rolename: "moderator" },
      { rolename: "guest" },
    ]);

    await users[0].addRole(roles[0]); //admin rolü

    await users[1].addRole(roles[1]);
    await users[2].addRole(roles[1]);

    await users[3].addRole(roles[2]);
    await users[4].addRole(roles[2]);

    await categories[0].addBlog(blogs[0]);
    await categories[0].addBlog(blogs[1]);
    await categories[0].addBlog(blogs[2]);
    await categories[0].addBlog(blogs[3]);
    await categories[0].addBlog(blogs[4]);
    await categories[0].addBlog(blogs[5]);
    await categories[0].addBlog(blogs[6]);
    await categories[1].addBlog(blogs[7]);
    await categories[1].addBlog(blogs[8]);

    await categories[1].addBlog(blogs[2]);
    await categories[1].addBlog(blogs[3]);

    await categories[2].addBlog(blogs[2]);
    await categories[2].addBlog(blogs[3]);

    await blogs[0].addCategory(categories[1]);
  }
}
module.exports = populate;
//sıra önemli
