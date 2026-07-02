import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useChat } from '../context/ChatContext';

const ConnectionStatus = () => {
  const { isConnected } = useChat();

  return (
    <View style={styles.container}>
      <View style={[styles.dot, { backgroundColor: isConnected ? '#25D366' : '#A0A0A0' }]} />
      <Text style={[styles.text, { color: isConnected ? '#25D366' : '#A0A0A0' }]}>
        {isConnected ? 'Connected' : 'Connecting...'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 4,
  },
  text: {
    fontSize: 11,
    fontWeight: '500',
  },
});

export default ConnectionStatus;
