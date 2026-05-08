const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
    methods: ["GET", "POST"]
  }
});

// Store active users and their roles
const activeUsers = new Map(); // socketId -> { userId, role, location }

io.on('connection', (socket) => {
  console.log('New connection:', socket.id);

  // Identity registration
  socket.on('register', ({ userId, role }) => {
    activeUsers.set(socket.id, { userId, role, location: null });
    socket.join(role); // Join a room for 'riders' or 'drivers'
    console.log(`User ${userId} registered as ${role}`);
  });

  // Location streaming
  socket.on('update_location', (location) => {
    const user = activeUsers.get(socket.id);
    if (user) {
      user.location = location;
      // Broadcast to all riders if it's a driver
      if (user.role === 'driver') {
        io.to('riders').emit('driver_moved', {
          driverId: user.userId,
          location: location
        });
      }
    }
  });

  // Ride Request lifecycle
  socket.on('request_ride', (rideData) => {
    console.log('New ride request:', rideData);
    // Send to all online drivers
    io.to('drivers').emit('incoming_ride', rideData);
  });

  socket.on('accept_ride', ({ rideId, driverId, riderId }) => {
    console.log(`Ride ${rideId} accepted by driver ${driverId}`);
    // Notify the specific rider
    io.emit(`ride_accepted_${riderId}`, {
      rideId,
      driverId,
      status: 'matched'
    });
  });

  socket.on('trip_status_update', ({ riderId, status }) => {
    io.emit(`trip_status_${riderId}`, { status });
  });

  socket.on('disconnect', () => {
    activeUsers.delete(socket.id);
    console.log('User disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => {
  console.log(`TrustDrive Backend running on port ${PORT}`);
});
