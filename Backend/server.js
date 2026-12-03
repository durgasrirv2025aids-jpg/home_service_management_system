const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const Services = require("./models/Services");

const app = express();

app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected Successfully"))
.catch((err) => console.log("Database Error:", err));


app.get("/", (req, res) => {
    res.send("Home Services Management System Backend Running");
});

app.post("/services", async (req, res) => {
    try {
        const newService = new Services(req.body);
        const savedService = await newService.save();
        res.status(201).json(savedService);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.get("/services", async (req, res) => {
    try {
        const services = await Services.find();
        res.json(services);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

app.put("/services/:id", async (req, res) => {
    try {
        const updatedService = await Services.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!updatedService) {
            return res.status(404).json({ message: "Service Not Found" });
        }

        res.json(updatedService);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.delete("/services/:id", async (req, res) => {
    try {
        const deletedService = await Services.findByIdAndDelete(req.params.id);

        if (!deletedService) {
            return res.status(404).json({ message: "Service Not Found" });
        }

        res.json({ message: "Service Deleted Successfully" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.get("/search/:key", async (req, res) => {
    try {
        const key = req.params.key;
        const services = await Services.find({
            $or: [
                { userName: { $regex: key, $options: "i" } },
                { serviceName: { $regex: key, $options: "i" } },
                { description: { $regex: key, $options: "i" } }
            ]
        });

        res.json(services);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});


app.listen(process.env.PORT || 3500, () =>
{
    console.log("Server is Running On PORT 3500")
})