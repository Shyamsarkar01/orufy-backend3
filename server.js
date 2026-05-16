const express = require("express");

const mongoose = require("mongoose");

const cors = require("cors");

require("dotenv").config();

const app = express();

/* Middleware */

app.use(cors());

app.use(express.json());

/* MongoDB */

mongoose.connect(process.env.MONGO_URI)

.then(() => {

  console.log("MongoDB Connected");

})

.catch((err) => {

  console.log(err);

});

/* Home Route */

app.get("/", (req, res) => {

  res.send("API Running");

});

/* Routes */

const productRoutes =
require("./routes/productRoutes");

const contactRoutes =
require("./routes/contactRoutes");

app.use(
  "/api/products",
  productRoutes
);

app.use(
  "/api/contact",
  contactRoutes
);

/* PORT */

const PORT =
process.env.PORT || 5000;

app.listen(PORT, () => {

  console.log(
    `Server Running On Port ${PORT}`
  );

});
