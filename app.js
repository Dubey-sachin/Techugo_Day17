require("dotenv").config();

const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const chatSocket = require("./src/socket/chatSocket.js");
const connectDB = require("./src/config/db.js");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: "*" },
});

chatSocket(io);
connectDB();


app.get("/", (req, res) => {
  res.send("backend running");
});

server.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});