const { io } = require("socket.io-client");

const socket = io("http://localhost:3000");

socket.on("connect", () => {
  console.log("Connected:", socket.id);

  socket.emit("join_room", {
    username: "raj",
    room: "room1"
  });

  setTimeout(() => {
    socket.emit("send_message", {
      message: "Hello from client"
    });
  }, 2000);
});

socket.on("receive_message", (data) => {
  console.log("Message:", data);
});

socket.on("user_joined", console.log);
socket.on("user_left", console.log);