const express = require("express");
const app = express();

app.use(express.json());

// Home route (test ke liye)
app.get("/", (req, res) => {
  res.send("Server is running 🚀");
});

// Webhook GET (browser test + verification)
app.get("/webhook", (req, res) => {
  res.send("Webhook is working ✔️");
});

// Webhook POST (real data yaha aayega)
app.post("/webhook", (req, res) => {
  console.log("Data received:", req.body);
  res.sendStatus(200);
});

// Server start
app.listen(process.env.PORT || 3000, () => {
  console.log("Server started");
});
