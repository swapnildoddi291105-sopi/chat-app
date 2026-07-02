import React, { useState, useRef, useCallback } from 'react';
import { View, TextInput, TouchableOpacity, Text, StyleSheet } from 'react-native';
import { useChat } from '../context/ChatContext';
import { lightTheme, darkTheme } from '../styles/theme';

const MessageInput = () => {
  const [text, setText] = useState('');
  const inputRef = useRef(null);
  const typingTimeoutRef = useRef(null);
  const { sendMessage, emitTyping, emitStopTyping, theme } = useChat();
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const handleSend = useCallback(() => {
    if (text.trim()) {
      sendMessage(text);
      setText('');
      emitStopTyping();
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }
    }
  }, [text, sendMessage, emitStopTyping]);

  const handleChangeText = useCallback(
    (value) => {
      setText(value);
      emitTyping();
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
      typingTimeoutRef.current = setTimeout(() => {
        emitStopTyping();
      }, 1000);
    },
    [emitTyping, emitStopTyping]
  );

  const handleKeyPress = useCallback(
    ({ nativeEvent }) => {
      if (nativeEvent?.key === 'Enter') {
        handleSend();
      }
    },
    [handleSend]
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.inputBg, borderTopColor: colors.inputBorder }]}>
      <TextInput
        ref={inputRef}
        style={[styles.input, { backgroundColor: colors.background, color: colors.inputText }]}
        placeholder="Type a message..."
        placeholderTextColor={colors.textSecondary}
        value={text}
        onChangeText={handleChangeText}
        onKeyPress={handleKeyPress}
        multiline
        maxLength={1000}
      />
      <TouchableOpacity
        style={[styles.sendButton, { backgroundColor: text.trim() ? colors.online : colors.offline }]}
        onPress={handleSend}
        disabled={!text.trim()}
      >
        <Text style={styles.sendIcon}>➤</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderTopWidth: 1,
  },
  input: {
    flex: 1,
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    maxHeight: 100,
  },
  sendButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  sendIcon: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});

export default MessageInput;
