import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useChat } from '../context/ChatContext';
import { lightTheme, darkTheme } from '../styles/theme';

const TypingIndicator = () => {
  const { typingUsers, theme } = useChat();
  const colors = theme === 'light' ? lightTheme : darkTheme;

  const typingNames = Object.values(typingUsers);
  if (typingNames.length === 0) return null;

  const text =
    typingNames.length === 1
      ? `${typingNames[0]} is typing...`
      : `${typingNames.length} people are typing...`;

  return (
    <View style={styles.container}>
      <View style={styles.dots}>
        <View style={[styles.dot, { backgroundColor: colors.typing }]} />
        <View style={[styles.dot, { backgroundColor: colors.typing }]} />
        <View style={[styles.dot, { backgroundColor: colors.typing }]} />
      </View>
      <Text style={[styles.text, { color: colors.typing }]}>{text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  dots: {
    flexDirection: 'row',
    marginRight: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginHorizontal: 1,
    opacity: 0.6,
  },
  text: {
    fontSize: 12,
    fontStyle: 'italic',
  },
});

export default TypingIndicator;
