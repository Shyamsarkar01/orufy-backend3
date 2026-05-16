const express = require("express");

const router = express.Router();

const Contact =
require("../models/Contact");

/* Add Contact */

router.post("/", async (req, res) => {

  try {

    const newContact =
      new Contact({

        name:
          req.body.name,

        email:
          req.body.email,

        message:
          req.body.message

      });

    const savedContact =
      await newContact.save();

    res.status(201).json(savedContact);

  } catch (error) {

    res.status(500).json({
      message: error.message
    });

  }

});

module.exports = router;