import { io } from 'socket.io-client';

// IMPORTANT: Change localhost to your computer's IP address if testing on a physical phone
const SERVER_URL = 'http://192.168.1.6:3001';

class SocketService {
  constructor() {
    this.socket = null;
  }

  connect() {
    if (!this.socket) {
      this.socket = io(SERVER_URL);
    }
    return this.socket;
  }

  getSocket() {
    return this.socket;
  }

  disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }
}

export default new SocketService();
