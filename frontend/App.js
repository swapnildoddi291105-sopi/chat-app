import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { ChatProvider, useChat } from './src/context/ChatContext';
import LoginPage from './src/pages/LoginPage';
import ChatPage from './src/pages/ChatPage';
import { ActivityIndicator, View, StyleSheet } from 'react-native';

const AppContent = () => {
  const { user, loading } = useChat();

  if (loading && !user) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#075E54" />
      </View>
    );
  }

  return (
    <>
      <StatusBar style="light" />
      {user ? <ChatPage /> : <LoginPage />}
    </>
  );
};

export default function App() {
  return (
    <SafeAreaProvider>
      <ChatProvider>
        <AppContent />
      </ChatProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#075E54',
  },
});
