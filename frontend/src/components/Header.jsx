import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ConnectionStatus from './ConnectionStatus';
import { useChat } from '../context/ChatContext';
import { lightTheme, darkTheme } from '../styles/theme';

const Header = () => {
  const { user, onlineUsers, logout, toggleTheme, theme } = useChat();
  const colors = theme === 'light' ? lightTheme : darkTheme;

  return (
    <SafeAreaView edges={['top']} style={[styles.safe, { backgroundColor: colors.headerBg }]}>
      <View style={[styles.container, { backgroundColor: colors.headerBg }]}>
        <View style={styles.left}>
          <Text style={[styles.title, { color: colors.headerText }]}>Chat App</Text>
          <Text style={[styles.subtitle, { color: colors.headerText }]}>
            {onlineUsers.length > 0
              ? `${onlineUsers.length} online`
              : 'No one online'}
          </Text>
        </View>
        <View style={styles.right}>
          <ConnectionStatus />
          <TouchableOpacity onPress={toggleTheme} style={styles.button}>
            <Text style={[styles.buttonText, { color: colors.headerText }]}>
              {theme === 'light' ? '🌙' : '☀️'}
            </Text>
          </TouchableOpacity>
          <TouchableOpacity onPress={logout} style={styles.button}>
            <Text style={[styles.buttonText, { color: colors.headerText }]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    backgroundColor: '#075E54',
  },
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  left: {
    flex: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
  },
  subtitle: {
    fontSize: 11,
    opacity: 0.9,
    marginTop: 1,
  },
  right: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  button: {
    marginLeft: 12,
    padding: 4,
  },
  buttonText: {
    fontSize: 13,
    fontWeight: '500',
  },
});

export default Header;
