const express = require("express");
const http = require("http");
const cors = require("cors");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "http://127.0.0.1:5500", // Live Server origin
    methods: ["GET", "POST"],
    credentials: true
  }
});

app.use(cors({
  origin: "http://127.0.0.1:5500", // Same origin as Live Server
  credentials: true
}));

io.on("connection", (socket) => {
  console.log("🟢 A user connected");

  socket.on("join", (nickname) => {
    socket.nickname = nickname || "Anonymous";
    socket.broadcast.emit("chatMessage", {
      sender: "System",
      text: `${socket.nickname} joined the chat 🫶`,
    });
  });

  socket.on("sendMessage", (msg) => {
    io.emit("chatMessage", {
      sender: socket.nickname || "Anonymous",
      text: msg
    });
  });

  socket.on("disconnect", () => {
    console.log("🔴 A user disconnected");
    if (socket.nickname) {
      socket.broadcast.emit("chatMessage", {
        sender: "System",
        text: `${socket.nickname} left the chat 👋`,
      });
    }
  });
});

const PORT = 5500;
server.listen(PORT, () => {
  console.log(`✅ SafeTalk server running at http://localhost:${PORT}`);
});
