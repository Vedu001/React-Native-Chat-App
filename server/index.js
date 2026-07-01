const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Store mappings between socket IDs and usernames
const users = {}; // socket.id -> username
const userSockets = {}; // username -> socket.id

const broadcastUserList = () => {
  const onlineUsers = Object.values(users);
  io.emit('user_list_update', onlineUsers);
};

io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Handle user login
  socket.on('user_login', (username) => {
    users[socket.id] = username;
    userSockets[username] = socket.id;
    console.log(`${username} logged in with socket ${socket.id}`);
    broadcastUserList();
  });

  socket.on('send_message', (data) => {
    const { targetUsername, message, username, time } = data;
    const targetSocketId = userSockets[targetUsername];
    
    if (targetSocketId) {
      // Send only to the target user
      io.to(targetSocketId).emit('receive_message', {
        username: username,
        message: message,
        time: time,
        from: username // Added to know who it's from
      });
    }
  });

  socket.on('disconnect', () => {
    const username = users[socket.id];
    console.log(`User disconnected: ${socket.id} (${username})`);
    
    if (username) {
      delete users[socket.id];
      delete userSockets[username];
      broadcastUserList();
    }
  });
});

const PORT = process.env.PORT || 3001;

server.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
