require("dotenv").config();
const express = require("express");
const http = require("http");
const WebSocket = require("ws");

const app = express();
const server = http.createServer(app);
const wss = new WebSocket.Server({ server });

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend Running");
});

wss.on("connection", (ws) => {
  console.log("Client connected");

  ws.on("message", (message) => {
    console.log("Received audio chunk");

    ws.send(JSON.stringify({
      speaker: "Speaker 1",
      text: "Sample live transcription..."
    }));
  });

  ws.on("close", () => {
    console.log("Client disconnected");
  });
});

const PORT = 5000;
server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});