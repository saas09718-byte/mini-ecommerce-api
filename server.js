require("dotenv").config();

const express = require("express");
const db = require("./config/database");

const app = express();

app.use(express.json());
app.use(require("./middleware/logger.middleware"));

app.use("/api/users", require("./routes/user.routes"));
app.use("/api/categories", require("./routes/category.routes"));
app.use("/api/products", require("./routes/product.routes"));

app.use((req, res) =>
  res.status(404).json({
    success: false,
    message: "Route not found",
  }),
);

app.use(require("./middleware/error.middleware"));

const port = process.env.PORT || 3000;

// Check database connection before starting server
async function startServer() {
  try {
    const connection = await db.getConnection();

    console.log("Database connected successfully!");

    connection.release();

    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Database connection failed!");
    console.error(error.message);
  }
}

startServer();
