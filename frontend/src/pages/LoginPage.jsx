import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useChat } from '../context/ChatContext';
import AsyncStorage from '@react-native-async-storage/async-storage';

const LoginPage = () => {
  const [username, setUsername] = useState('');
  const [savedUsername, setSavedUsername] = useState('');
  const { login, loading, error } = useChat();

  useEffect(() => {
    AsyncStorage.getItem('chat_username').then((name) => {
      if (name) setSavedUsername(name);
    });
  }, []);

  const handleLogin = async () => {
    const name = (username || savedUsername).trim();
    if (!name) return;
    try {
      await login(name);
    } catch {}
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.container}
      >
        <View style={styles.header}>
          <Text style={styles.headerIcon}>💬</Text>
          <Text style={styles.headerTitle}>Chat App</Text>
          <Text style={styles.headerSubtitle}>Enter your username to join</Text>
        </View>

        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder={savedUsername ? `Welcome back, ${savedUsername}!` : 'Enter username'}
            placeholderTextColor="#999"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="go"
            onSubmitEditing={handleLogin}
            editable={!loading}
          />
          {error && <Text style={styles.error}>{error}</Text>}
          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleLogin}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>
                {savedUsername ? `Join as ${savedUsername}` : 'Join Chat'}
              </Text>
            )}
          </TouchableOpacity>
          {savedUsername && !username && (
            <TouchableOpacity
              style={styles.resetButton}
              onPress={async () => {
                await AsyncStorage.removeItem('chat_username');
                setSavedUsername('');
              }}
            >
              <Text style={styles.resetText}>Use a different username</Text>
            </TouchableOpacity>
          )}
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: '#075E54',
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 40,
  },
  headerIcon: {
    fontSize: 64,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFFFFF',
    marginTop: 12,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 24,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
  },
  input: {
    backgroundColor: '#F0F0F0',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    color: '#303030',
  },
  button: {
    backgroundColor: '#075E54',
    borderRadius: 8,
    paddingVertical: 14,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  error: {
    color: '#E53935',
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
  resetButton: {
    marginTop: 12,
    alignItems: 'center',
  },
  resetText: {
    color: '#075E54',
    fontSize: 13,
  },
});

export default LoginPage;
