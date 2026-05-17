const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Contact = require("./models/Contact");

const app = express();


// ================= MIDDLEWARE =================

app.use(cors());

app.use(express.json());


// ================= DATABASE CONNECTION =================

mongoose.connect(process.env.MONGO_URI)

.then(() => {
    console.log("MongoDB Connected Successfully");
})

.catch((error) => {
    console.log(error);
});


// ================= ROUTES =================

app.get("/", (req, res) => {

    res.send("Portfolio Backend Running");

});


// ================= CONTACT API =================

app.post("/contact", async (req, res) => {

    try {

        const newContact = new Contact({

            name: req.body.name,

            email: req.body.email,

            message: req.body.message

        });

        await newContact.save();

        res.status(201).json({

            success: true,

            message: "Message Sent Successfully!"

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: "Server Error"

        });

    }

});


// ================= PORT =================

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server Running on Port ${PORT}`);

});