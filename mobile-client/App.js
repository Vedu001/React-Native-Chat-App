// Polyfills for React Native to support socket.io-client
import 'react-native-url-polyfill/auto';
import { TextEncoder, TextDecoder } from 'text-encoding';
if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
}
if (typeof global.TextDecoder === 'undefined') {
  global.TextDecoder = TextDecoder;
}

import { StatusBar } from 'expo-status-bar';
import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView } from 'react-native';

import socketService from './src/services/socket';
import colors from './src/theme/colors';

import Login from './src/components/Login';
import UserList from './src/components/UserList';
import Chat from './src/components/Chat';

export default function App() {
  const [username, setUsername] = useState('');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [onlineUsers, setOnlineUsers] = useState([]);
  const [targetUsername, setTargetUsername] = useState(null);
  
  // Dictionary to store messages: { "Alice": [{message, username, time}, ...], "Bob": [...] }
  const [chatHistories, setChatHistories] = useState({});

  useEffect(() => {
    // Only set up listeners once logged in
    if (!isLoggedIn) return;

    const socket = socketService.connect();

    socket.on('user_list_update', (users) => {
      setOnlineUsers(users);
    });

    socket.on('receive_message', (data) => {
      const { username: fromUser, message, time } = data;
      setChatHistories(prev => {
        const history = prev[fromUser] || [];
        return {
          ...prev,
          [fromUser]: [...history, { username: fromUser, message, time }]
        };
      });
    });

    return () => {
      socket.off('user_list_update');
      socket.off('receive_message');
    };
  }, [isLoggedIn]);

  const handleLogin = (user) => {
    setUsername(user);
    setIsLoggedIn(true);
    
    const socket = socketService.connect();
    socket.emit('user_login', user);
  };

  const handleLogout = () => {
    setUsername('');
    setIsLoggedIn(false);
    setTargetUsername(null);
    setChatHistories({});
    
    socketService.disconnect();
  };

  const handleSelectUser = (target) => {
    setTargetUsername(target);
  };

  const handleSendMessage = (messageText) => {
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const messageData = {
      targetUsername: targetUsername,
      username: username,
      message: messageText,
      time: time
    };
    
    const socket = socketService.getSocket();
    if (socket) {
      socket.emit('send_message', messageData);
    }
    
    // Add to local history
    setChatHistories(prev => {
      const history = prev[targetUsername] || [];
      return {
        ...prev,
        [targetUsername]: [...history, { username: username, message: messageText, time }]
      };
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" />
      {!isLoggedIn ? (
        <Login onLogin={handleLogin} />
      ) : !targetUsername ? (
        <UserList 
          onlineUsers={onlineUsers} 
          currentUsername={username}
          onSelectUser={handleSelectUser}
          onLogout={handleLogout}
        />
      ) : (
        <Chat 
          currentUsername={username}
          targetUsername={targetUsername}
          messages={chatHistories[targetUsername] || []}
          onSendMessage={handleSendMessage}
          onBack={() => setTargetUsername(null)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
});
