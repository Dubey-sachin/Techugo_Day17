const { io } = require("socket.io-client");
const readline = require("readline");

const socket = io("http://localhost:3000"); // apna port yaha daalo

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let username = "";
let room = "";

rl.question("Enter username: ", (name) => {
  username = name;

  rl.question("Enter room: ", (rm) => {
    room = rm;
    socket.emit("join_room", { username, room });

    console.log(`Joined room: ${room}`);
    startChat();
  });
});

function startChat() {
  rl.on("line", (input) => {
    socket.emit("send_message", { message: input });
  });
}


socket.on("receive_message", (data) => {
  console.log(`\n${data.username}: ${data.message}`);
});


socket.on("user_joined", (data) => {
  console.log(`\n${data.message}`);
});


socket.on("user_left", (data) => {
  console.log(`\n${data.message}`);
});