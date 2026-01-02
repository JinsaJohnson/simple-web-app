const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

// serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// API route
app.get("/api/message", (req, res) => {
  res.json({
    message: "Hello 👋 from Backend running on same server"
  });
});

app.listen(PORT, () => {
  console.log(`App running at http://localhost:${PORT}`);
});
