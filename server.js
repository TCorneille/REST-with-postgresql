const express = require("express");
const studentRoutes = require("./src/student/routes");
const pool = require("./db"); // 👈 import DB

const app = express();
const port = 3000;

// ✅ middleware (REQUIRED)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ test database connection
(async () => {
  try {
    await pool.query("SELECT 1");
    console.log("✅ Database connected successfully");
  } catch (error) {
    console.error("❌ Database connection failed:", error.message);
  }
})();

// routes
app.use("/students", studentRoutes);

app.listen(port, () =>
  console.log(`🚀 Server running on port ${port}`)
);
