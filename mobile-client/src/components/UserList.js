import React from 'react';
import { StyleSheet, Text, View, TouchableOpacity, FlatList } from 'react-native';
import colors from '../theme/colors';

const UserList = ({ onlineUsers, currentUsername, onSelectUser, onLogout }) => {
  const availableUsers = onlineUsers.filter(u => u !== currentUsername);

  const renderItem = ({ item }) => (
    <TouchableOpacity style={styles.userCard} onPress={() => onSelectUser(item)}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>{item.charAt(0).toUpperCase()}</Text>
      </View>
      <Text style={styles.userName}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Online Users</Text>
        <TouchableOpacity style={styles.logoutBtn} onPress={onLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
      
      {availableUsers.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No one else is online right now.</Text>
        </View>
      ) : (
        <FlatList
          data={availableUsers}
          keyExtractor={(item) => item}
          renderItem={renderItem}
          contentContainerStyle={styles.listArea}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    width: '100%',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: colors.surfaceHighlight,
    borderBottomWidth: 1,
    borderBottomColor: colors.border,
    marginTop: 40,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: colors.textPrimary,
  },
  logoutBtn: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: colors.borderStrong,
  },
  logoutText: {
    color: colors.textPrimary,
    fontSize: 14,
  },
  listArea: {
    padding: 16,
  },
  userCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    backgroundColor: colors.surfaceLight,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.borderLight,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  userName: {
    fontSize: 18,
    color: colors.textPrimary,
    fontWeight: '500',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    color: colors.textSecondary,
    fontSize: 16,
    textAlign: 'center',
  }
});

export default UserList;
