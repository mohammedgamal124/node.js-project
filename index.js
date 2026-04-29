const express = require("express");
const mongoose = require("mongoose");
const article = require("./models/Article");

const app = express();
app.use(express.json());

mongoose
  .connect(
    "mongodb+srv://mohamedgam55678_db_user:hamody2026@cluster0.q9c4bu3.mongodb.net/?appName=Cluster0",
  )
  // mongodb+srv://mohamedgam55678_db_user:<db_password>@cluster0.nurzmhr.mongodb.net/?appName=Cluster0
  .then(() => {
    console.log("connected successfuly");
  })
  .catch(() => {
    console.log("rerror wiht connoecting with the dbi");
  });

// const pro = [
//   { id: 1, name: "infinx", price: 2000, size: "128agb" },
//   { id: 2, name: "oppo", price: 2400, size: "256agb" },
// ];

app.get("/", (req, res) => {
  res.send("Hello Backend 🚀");
});

// app.delete("/products/:id", (req, res) => {
//   const id = parseInt(req.params.id);

//   const findex = pro.findIndex((i) => i.id === id);

//   if (findex === -1) {
//     return res.status(404).json({ message: "Product not fount " });
//   }
//   // res.json([
//   //   { id: "1", name: "iphone", price: "1200" },
//   //   { id: "2", name: "samsund", price: "520" },
//   // ]);

//   const deleteProduct = pro.splice(findex,1);
//   res.json({
//     message:"product deleted",
//     product:deleteProduct[0]
//   })
//   // res.send(`name:${proo.name} , price: ${proo.price} ,size: ${proo.size}`);
// });

app.get("/sayhello", (req, res) => {
  console.log(req.body);
  // res.send(pro[1].name);
  // res.send("sadw")
  res.send(`email:${req.body.email} ,phone:${req.body.phone}`);
});

//  artical endpoint
app.post("/articals", async (req, res) => {
  const newarticle = new article();

  const artitle = req.body.articalTitle;
  const artBody = req.body.articalBody;
  const artEmail = req.body.email

  newarticle.title = artitle;
  newarticle.body = artBody;
  newarticle.email ="rtEmail";
  newarticle.numberoflike = 0;

  await newarticle.save();
  res.send("the new artical has been successfuly");
});
app.get("/articals", async (req, res) => {
  try {
    const articals = await article.find();
    console.log("the articles are", articals);
    res.json(articals);
  } catch (error) {
    console.log("error reading");
  }
});

app.get("/articals/:articalaid", async (req, res) => {
  const id = req.params.articalaid;

  try {
    const articalid = await article.findById(id);

    res.json(articalid[0]);
    return;
  } catch (error) {
    console.log("cant see ");
    return res.send("error");
  }
});

app.get("/showarticles", async(req,res)=>{
const articales = await article.find()

  res.render("articles.ejs",{
    allarticles: articales
  })
})

app.listen(3000, () => {
  console.log("i am listening in prot 3000");
});
