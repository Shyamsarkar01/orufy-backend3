const mongoose = require("mongoose");

const productSchema =
new mongoose.Schema({

  productId: {

    type: String

  },

  title: {

    type: String,

    required: true

  },

  description: {

    type: String,

  },

  price: {

    type: Number,

    required: true

  },

  image: {

    type: String,

  }

}, {
  timestamps: true
});

module.exports =
mongoose.model(
  "Product",
  productSchema
);