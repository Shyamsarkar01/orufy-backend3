const express = require("express");
const router = express.Router();

const Product = require("../models/Product");

/* Get Products */

router.get("/", async (req, res) => {

  try {

    const products = await Product.find();

    res.json(products);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* Add Product */

router.post("/", async (req, res) => {

  try {

    const totalProducts =
      await Product.countDocuments();

    const newProduct =
      new Product({

        productId:
          "PROD-" + (totalProducts + 1),

        title:
          req.body.title,

        description:
          req.body.description,

        price:
          req.body.price,

        image:
          req.body.image

      });

    const savedProduct =
      await newProduct.save();

    res.status(201).json(savedProduct);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

/* Delete Product */

router.delete("/:id", async (req, res) => {

  try {

    await Product.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message: "Product Deleted"
    });

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;