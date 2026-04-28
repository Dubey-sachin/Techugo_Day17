const Message = require("../models/Message");
const User = require("../models/User");

module.exports = (io) => {

  io.on("connection", (socket) => {

    console.log("Client connected:", socket.id);
    socket.on("join_room", async ({ username, room }) => {
      try {

        socket.join(room);

        await User.create({
          socketId: socket.id,
          username,
          room,
        });

        console.log(`${username} joined ${room}`);

        socket.to(room).emit("user_joined", {
          user: username,
          message: `${username} joined`,
        });

      } catch (err) {
        console.error("Join room error:", err);
      }
    });


    socket.on("send_message", async ({ message }) => {
      try {

        const user = await User.findOne({ socketId: socket.id });
        if (!user) return;

        const messageData = {
          username: user.username,
          room: user.room,
          message,
          timestamp: new Date(),
        };

        await Message.create(messageData);

        io.to(user.room).emit("receive_message", messageData);

      } catch (err) {
        console.error("Send message error:", err);
      }
    });

    socket.on("disconnect", async () => {
  try {

    const user = await User.findOne({ socketId: socket.id });

    if (!user) return;

    const { username, room } = user;

    await User.deleteOne({ socketId: socket.id });

    console.log(`${username} disconnected from ${room}`);

    socket.to(room).emit("user_left", {
      user: username,
      message: `${username} left`,
    });

  } catch (err) {
    console.error("Disconnect error:", err);
  }
});

  });

};