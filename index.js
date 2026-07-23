const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path");

const connectDB = require("./databse");
const visitorRoutes = require("./routes/visitorRoutes");

dotenv.config();
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

// Serve static files
app.use(express.static(path.join(__dirname, "public")));

// API
app.use("/api/visitors", visitorRoutes);

app.listen(5000, () => {
    console.log("Server started on port 5000");
    console.log("Open Browser: http://localhost:5000");
});