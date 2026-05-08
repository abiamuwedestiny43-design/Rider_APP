import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';

const MOCK_MESSAGES = [
  { id: '1', sender: 'rider', text: 'Hello Captain, I am waiting at the main gate.', time: '10:02 AM' },
  { id: '2', sender: 'captain', text: 'Noted. I am just 2 mins away. Stuck in a bit of traffic near the junction.', time: '10:03 AM' },
  { id: '3', sender: 'rider', text: 'Okay, no problem. I am wearing a white shirt.', time: '10:04 AM' },
];

export default function ChatScreen() {
  const [messages, setMessages] = useState(MOCK_MESSAGES);
  const [inputText, setInputText] = useState('');

  const sendMessage = () => {
    if (!inputText.trim()) return;
    const newMessage = {
      id: Date.now().toString(),
      sender: 'captain',
      text: inputText,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    setMessages([...messages, newMessage]);
    setInputText('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.riderName}>Emeka Obi</Text>
          <Text style={styles.riderStatus}>Active Trip</Text>
        </View>
        <TouchableOpacity style={styles.callBtn}>
          <Text style={styles.callIcon}>📞</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.chatArea} showsVerticalScrollIndicator={false}>
        {messages.map((msg) => (
          <View 
            key={msg.id} 
            style={[
              styles.messageBubble, 
              msg.sender === 'captain' ? styles.captainBubble : styles.riderBubble
            ]}
          >
            <Text style={[
              styles.messageText,
              msg.sender === 'captain' ? styles.captainText : styles.riderText
            ]}>
              {msg.text}
            </Text>
            <Text style={[
              styles.messageTime,
              msg.sender === 'captain' ? styles.captainTime : styles.riderTime
            ]}>
              {msg.time}
            </Text>
          </View>
        ))}
      </ScrollView>

      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={inputText}
            onChangeText={setInputText}
          />
          <TouchableOpacity style={styles.sendBtn} onPress={sendMessage}>
            <Text style={styles.sendIcon}>➔</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F9FA' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    backgroundColor: '#FFF',
    borderBottomWidth: 1,
    borderColor: '#EEE',
  },
  backBtn: { padding: 5 },
  backText: { fontSize: 24, color: '#333' },
  headerInfo: { flex: 1, marginLeft: 15 },
  riderName: { fontSize: 18, fontWeight: '800', color: '#333' },
  riderStatus: { fontSize: 12, color: '#27AE60', fontWeight: '600' },
  callBtn: { padding: 5 },
  callIcon: { fontSize: 20 },

  chatArea: { padding: 20, gap: 15 },
  messageBubble: {
    maxWidth: '80%',
    padding: 12,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  riderBubble: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF',
    borderBottomLeftRadius: 5,
  },
  captainBubble: {
    alignSelf: 'flex-end',
    backgroundColor: '#27AE60',
    borderBottomRightRadius: 5,
  },
  messageText: { fontSize: 15, lineHeight: 20 },
  riderText: { color: '#333' },
  captainText: { color: '#FFF' },
  messageTime: { fontSize: 10, marginTop: 4, alignSelf: 'flex-end' },
  riderTime: { color: '#AAA' },
  captainTime: { color: 'rgba(255,255,255,0.7)' },

  inputArea: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: '#FFF',
    borderTopWidth: 1,
    borderColor: '#EEE',
    alignItems: 'center',
    gap: 10,
  },
  input: {
    flex: 1,
    height: 44,
    backgroundColor: '#F2F2F2',
    borderRadius: 22,
    paddingHorizontal: 20,
    fontSize: 15,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#27AE60',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendIcon: { color: '#FFF', fontSize: 20 },
});
