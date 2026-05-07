const express = require("express");

const app = express();

console.log("UPDATED FILE RUNNING");

app.use(express.json());

// Home route
app.get("/webhook", (req, res) => {
  const verifyToken = "myverifytoken123";

  const mode = req.query["hub.mode"];
  const token = req.query["hub.verify_token"];
  const challenge = req.query["hub.challenge"];

  if (mode === "subscribe" && token === verifyToken) {
    return res.status(200).send(challenge);
  }

  res.sendStatus(403);
});

// Incoming messages
app.post("/webhook", (req, res) => {
  console.log("Message received:");
  console.log(req.body);

  res.sendStatus(200);
});

app.listen(3000, () => {
  console.log("Server running on port 3000 🚀");
});