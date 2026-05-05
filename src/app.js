const express = require("express");
const { AppDataSource } = require("./data-source");
const cartRoutes = require("./routes/cartRoutes");

const app = express();
app.use(express.json());

app.use("/api/users/:userId/cart", cartRoutes);


AppDataSource.initialize()
  .then(() => {
    console.log("Database connected");
    app.listen(3000, () => {
      console.log("Server running on http://localhost:3000");
    });
  })
  .catch((err) => {
    console.error("DB connection failed:", err);
  });
