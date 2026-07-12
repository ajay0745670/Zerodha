require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const bodyParser = require("body-parser");
const axios = require("axios");

const { HoldingsModel } = require("./model/HoldingsModel");
const { PositionsModel } = require("./model/PositionsModel");
const { OrderModel } = require("./model/OrdersModel");

const app = express();

const PORT = process.env.PORT || 3002;
const URL = process.env.MONGO_URL;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// Database Connection
mongoose
  .connect(URL)
  .then(() => {
    console.log("Database connected");

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database connection failed");
    console.log(err);
  });

// ===================== ROUTES =====================

// Get all Holdings
app.get("/allHoldings", async (req, res) => {
  try {
    const allHoldings = await HoldingsModel.find({});
    res.json(allHoldings);
    console.log(res.json(allHoldings));
  } catch (err) { 
    res.status(500).json({
      message: "Error fetching holdings",
      error: err.message,
    });
  }
});

// Get all Positions
app.get("/allPositions", async (req, res) => {
  try {
    const allPositions = await PositionsModel.find({});
    res.json(allPositions);
    console.log(res.json(allPositions));
  } catch (err) {
    res.status(500).json({
      message: "Error fetching positions",
      error: err.message,
    });
  }
});   

app.post("/newOrder",async (req,res)=>{
   let newOrder=new OrderModel({
       name:req.body.name,
       qty:req.body.qty,
       price:req.body.price,
       mode:req.body.mode,
   })
   await newOrder.save();
   res.send("Buy successfully");
})