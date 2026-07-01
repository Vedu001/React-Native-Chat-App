# Real-Time Private Chat App (React Native & Node.js)

A premium, modern real-time direct messaging application built with React Native (Expo) and a Node.js/Socket.io backend. It features private 1-on-1 chatting, active user discovery, and a sleek dark-mode user interface.

## Features

- **Direct Messaging**: Chat privately 1-on-1 with other users in real time.
- **Active User Discovery**: Automatically see who else is currently online.
- **Real-Time Communication**: Driven by Socket.io for instant message delivery and status updates.
- **Modern Glassmorphism UI**: Beautiful dark-mode design with clean typography and smooth transitions.
- **Clean Architecture**: Decoupled Socket.io services, component modularity, and a centralized color theme system.

## Tech Stack

- **Frontend**: React Native, Expo, Socket.io-Client
- **Backend**: Node.js, Express, Socket.io
- **Styling**: StyleSheet (Vanilla CSS principles in React Native)

## Project Structure

```
├── mobile-client/         # React Native Expo App
│   ├── src/
│   │   ├── components/    # Modular UI (Login, UserList, Chat)
│   │   ├── services/      # Socket connection singleton
│   │   └── theme/         # Centralized colors config
│   └── App.js             # App entry, polyfills, navigation
│
└── server/                # Node.js + Socket.io Server
    └── index.js           # Server logic and DM routing
```

## Getting Started

### 1. Prerequisites
Make sure you have Node.js installed on your machine.

### 2. Run the Backend Server
```bash
cd server
npm install
npm start
```
The server will run on `http://localhost:3001`.

### 3. Run the Mobile App (Expo)
```bash
cd mobile-client
npm install
npx expo start
```
*Note: To run on physical mobile devices, update `SERVER_URL` in `mobile-client/src/services/socket.js` and `mobile-client/App.js` with your computer's local IP address (e.g. `http://192.168.1.X:3001`).*
