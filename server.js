require("dotenv/config")
const express = require('express');
const {connectMongoDb} = require("./db/connection")
const Product = require("./models/productmodel")

const app = express();
const port = 3000;

connectMongoDb(process.env.MONGODB_URL);


// Find the top 5 most expensive products
app.get("/top5MostExpensiveProducts", async (req, res)=>{
   const top5Products = await Product.aggregate([
  { $sort: { price: -1 } },
  { $limit: 5 }
]);

   return res.json(top5Products);

});

app.listen(port, () => {
    console.log(`server is running on http://localhost${port}`)
})