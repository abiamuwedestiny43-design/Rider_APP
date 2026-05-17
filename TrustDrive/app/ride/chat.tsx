'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { socketService, ChatMessage } from '@/services/socketService';
import { Colors, BorderRadius } from '@/constants/Colors';

export default function ChatScreen() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const scrollRef = useRef<ScrollView>(null);

  useEffect(() => {
    socketService.on('chat_message', (msg: ChatMessage) => {
      setMessages(prev => [...prev, msg]);
    });
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollToEnd({ animated: true });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const myMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'rider',
      text: input,
      timestamp: Date.now(),
    };

    setMessages(prev => [...prev, myMsg]);
    socketService.sendMessage(input);
    setInput('');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View>
          <Text style={styles.driverName}>Emeka A.</Text>
          <Text style={styles.driverSub}>Toyota Corolla · LSD 432 KT</Text>
        </View>
      </View>

      <ScrollView 
        ref={scrollRef}
        style={styles.chatList}
        contentContainerStyle={styles.chatContent}
      >
        {messages.map((msg) => (
          <View 
            key={msg.id} 
            style={[styles.msgWrapper, msg.sender === 'rider' ? styles.msgRider : styles.msgDriver]}
          >
            <View style={[styles.bubble, msg.sender === 'rider' ? styles.bubbleRider : styles.bubbleDriver]}>
              <Text style={[styles.msgText, msg.sender === 'rider' ? styles.textRider : styles.textDriver]}>
                {msg.text}
              </Text>
            </View>
            <Text style={styles.timestamp}>
              {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </Text>
          </View>
        ))}
      </ScrollView>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Type a message..."
            value={input}
            onChangeText={setInput}
            multiline
          />
          <TouchableOpacity onPress={handleSend} style={styles.sendBtn}>
            <Text style={styles.sendIcon}>⬆️</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F0F0',
    gap: 12,
  },
  backBtn: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
  backIcon: { fontSize: 24, fontWeight: '700', color: '#0A0A0A' },
  driverName: { fontSize: 16, fontWeight: '700', color: '#0A0A0A' },
  driverSub: { fontSize: 12, color: '#666' },

  chatList: { flex: 1 },
  chatContent: { padding: 16, gap: 16 },
  
  msgWrapper: { maxWidth: '80%' },
  msgRider: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  msgDriver: { alignSelf: 'flex-start', alignItems: 'flex-start' },

  bubble: { paddingHorizontal: 16, paddingVertical: 10, borderRadius: 20 },
  bubbleRider: { backgroundColor: Colors.brand.primary },
  bubbleDriver: { backgroundColor: '#F0F0F0' },
  
  msgText: { fontSize: 15, lineHeight: 20 },
  textRider: { color: '#FFF' },
  textDriver: { color: '#0A0A0A' },
  
  timestamp: { fontSize: 10, color: '#AAA', marginTop: 4 },

  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    paddingBottom: Platform.OS === 'ios' ? 32 : 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    backgroundColor: '#FFF',
    gap: 12,
  },
  input: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    fontSize: 15,
    maxHeight: 100,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: Colors.brand.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendIcon: { fontSize: 18 },
});
