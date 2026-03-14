const express = require("express");
const connectDB = require("./config/db");
const app = express();
require("dotenv").config();
const cors = require("cors");

app.use(cors());
app.use(express.json());

connectDB();

const port = process.env.PORT || 5000;

app.use("/api/v1/product", require("./routes/product.route"));
app.use("/api/v1/auth", require("./routes/user.route"));

app.listen(port, () => {
  console.log(`Server is running on port http://localhost:${port}`);
});
