import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { lightTheme, darkTheme } from '../styles/theme';

const formatTime = (timestamp) => {
  const date = new Date(timestamp);
  const now = new Date();
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');

  if (date.toDateString() === now.toDateString()) {
    return `${hours}:${minutes}`;
  }
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  return `${day}/${month} ${hours}:${minutes}`;
};

const MessageBubble = ({ message, isOwn, theme }) => {
  const colors = theme === 'light' ? lightTheme : darkTheme;

  if (message.type === 'system') {
    return (
      <View style={styles.systemContainer}>
        <Text style={[styles.systemText, { color: colors.systemMessage }]}>
          {message.text}
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.container, isOwn ? styles.own : styles.other]}>
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: isOwn ? colors.bubbleOwn : colors.bubbleOther,
          },
        ]}
      >
        {!isOwn && (
          <Text style={[styles.username, { color: '#00A884' }]}>
            {message.username}
          </Text>
        )}
        <Text style={[styles.text, { color: colors.bubbleText }]}>
          {message.text}
        </Text>
        <Text style={[styles.time, { color: colors.bubbleTime }]}>
          {formatTime(message.timestamp)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: 2,
    marginHorizontal: 12,
    flexDirection: 'row',
  },
  own: {
    justifyContent: 'flex-end',
  },
  other: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '78%',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 1,
  },
  username: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 2,
  },
  text: {
    fontSize: 15,
    lineHeight: 20,
  },
  time: {
    fontSize: 11,
    alignSelf: 'flex-end',
    marginTop: 4,
  },
  systemContainer: {
    alignItems: 'center',
    marginVertical: 8,
    paddingHorizontal: 24,
  },
  systemText: {
    fontSize: 12,
    fontStyle: 'italic',
    textAlign: 'center',
  },
});

export default MessageBubble;
