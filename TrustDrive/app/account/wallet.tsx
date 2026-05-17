'use client';

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  TextInput,
  Modal,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Colors, BorderRadius } from '@/constants/Colors';
import { LinearGradient } from 'expo-linear-gradient';

const { height: SCREEN_HEIGHT } = Dimensions.get('window');

const TRANSACTIONS = [
  { id: '1', type: 'Ride Payment', amount: '-₦2,450', date: 'May 08, 2026', status: 'Success' },
  { id: '2', type: 'Wallet Top-up', amount: '+₦10,000', date: 'May 07, 2026', status: 'Success' },
  { id: '3', type: 'Ride Payment', amount: '-₦1,200', date: 'May 06, 2026', status: 'Success' },
];

export default function WalletScreen() {
  const [showTopUp, setShowTopUp] = useState(false);
  const [amount, setAmount] = useState('');

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Header */}
        <View style={styles.header}>
           <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
              <Text style={styles.backIcon}>←</Text>
           </TouchableOpacity>
           <Text style={styles.headerTitle}>TrustWallet</Text>
           <View style={{ width: 40 }} />
        </View>

        {/* Card Section */}
        <View style={styles.cardContainer}>
           <LinearGradient
             colors={['#000', '#222']}
             style={styles.card}
           >
              <Text style={styles.cardLabel}>Available Balance</Text>
              <Text style={styles.cardAmount}>₦12,450.00</Text>
              <View style={styles.cardFooter}>
                 <Text style={styles.cardUser}>AYO B. OBALOLUWA</Text>
                 <Text style={styles.cardLogo}>TRUSTDRIVE</Text>
              </View>
           </LinearGradient>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
           <TouchableOpacity style={styles.actionBtn} onPress={() => setShowTopUp(true)}>
              <View style={[styles.actionIconBox, { backgroundColor: '#E8F5E9' }]}>
                 <Text style={styles.actionIcon}>➕</Text>
              </View>
              <Text style={styles.actionText}>Top Up</Text>
           </TouchableOpacity>
           <TouchableOpacity style={styles.actionBtn}>
              <View style={[styles.actionIconBox, { backgroundColor: '#E3F2FD' }]}>
                 <Text style={styles.actionIcon}>↔️</Text>
              </View>
              <Text style={styles.actionText}>Transfer</Text>
           </TouchableOpacity>
           <TouchableOpacity style={styles.actionBtn}>
              <View style={[styles.actionIconBox, { backgroundColor: '#F3E5F5' }]}>
                 <Text style={styles.actionIcon}>📄</Text>
              </View>
              <Text style={styles.actionText}>Request</Text>
           </TouchableOpacity>
        </View>

        {/* Transaction History */}
        <View style={styles.historySection}>
           <Text style={styles.sectionTitle}>Recent Transactions</Text>
           {TRANSACTIONS.map((tx) => (
             <View key={tx.id} style={styles.txItem}>
                <View style={styles.txIconBox}>
                   <Text style={styles.txIcon}>{tx.amount.startsWith('+') ? '📥' : '📤'}</Text>
                </View>
                <View style={styles.txInfo}>
                   <Text style={styles.txType}>{tx.type}</Text>
                   <Text style={styles.txDate}>{tx.date}</Text>
                </View>
                <View style={styles.txAmountBox}>
                   <Text style={[styles.txAmount, { color: tx.amount.startsWith('+') ? '#27AE60' : '#333' }]}>
                      {tx.amount}
                   </Text>
                </View>
             </View>
           ))}
        </View>
      </ScrollView>

      {/* Top Up Modal (Simulated Paystack/Flutterwave Flow) */}
      <Modal
        visible={showTopUp}
        animationType="slide"
        transparent={true}
      >
        <View style={styles.modalOverlay}>
           <View style={styles.modalContent}>
              <View style={styles.modalHeader}>
                 <Text style={styles.modalTitle}>Top Up Wallet</Text>
                 <TouchableOpacity onPress={() => setShowTopUp(false)}>
                    <Text style={styles.closeModal}>✕</Text>
                 </TouchableOpacity>
              </View>

              <Text style={styles.inputLabel}>Enter Amount (NGN)</Text>
              <TextInput
                style={styles.amountInput}
                placeholder="0.00"
                keyboardType="numeric"
                value={amount}
                onChangeText={setAmount}
                autoFocus
              />

              <View style={styles.paymentMethods}>
                 <Text style={styles.methodTitle}>Pay with:</Text>
                 <TouchableOpacity style={styles.methodItem}>
                    <Text style={styles.methodIcon}>💳</Text>
                    <Text style={styles.methodLabel}>Card (Paystack)</Text>
                    <View style={styles.methodRadioActive} />
                 </TouchableOpacity>
                 <TouchableOpacity style={styles.methodItem}>
                    <Text style={styles.methodIcon}>🏦</Text>
                    <Text style={styles.methodLabel}>Bank Transfer</Text>
                    <View style={styles.methodRadio} />
                 </TouchableOpacity>
              </View>

              <TouchableOpacity 
                style={styles.payBtn}
                onPress={() => {
                  setShowTopUp(false);
                  alert(`Success! ₦${amount} has been added to your wallet.`);
                }}
              >
                 <LinearGradient
                   colors={[Colors.brand.primary, '#004d00']}
                   style={styles.payGradient}
                 >
                    <Text style={styles.payText}>Pay ₦{amount || '0'}</Text>
                 </LinearGradient>
              </TouchableOpacity>
              
              <Text style={styles.secureText}>🔒 Secured by Paystack & TrustDrive</Text>
           </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFF' },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 20 },
  backBtn: { padding: 5 },
  backIcon: { fontSize: 24, color: '#333' },
  headerTitle: { fontSize: 20, fontWeight: '800' },

  cardContainer: { padding: 20 },
  card: { height: 200, borderRadius: 24, padding: 25, justifyContent: 'space-between' },
  cardLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 14, fontWeight: '600' },
  cardAmount: { color: '#FFF', fontSize: 32, fontWeight: '900' },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  cardUser: { color: 'rgba(255,255,255,0.8)', fontSize: 12, fontWeight: '700', letterSpacing: 1 },
  cardLogo: { color: Colors.brand.primary, fontSize: 10, fontWeight: '900', letterSpacing: 2 },

  actions: { flexDirection: 'row', justifyContent: 'space-around', padding: 20 },
  actionBtn: { alignItems: 'center', gap: 10 },
  actionIconBox: { width: 56, height: 56, borderRadius: 20, alignItems: 'center', justifyContent: 'center' },
  actionIcon: { fontSize: 20 },
  actionText: { fontSize: 12, fontWeight: '700', color: '#555' },

  historySection: { padding: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '800', color: '#0A0A0A', marginBottom: 20 },
  txItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 20 },
  txIconBox: { width: 44, height: 44, borderRadius: 12, backgroundColor: '#F8F9FA', alignItems: 'center', justifyContent: 'center' },
  txIcon: { fontSize: 18 },
  txInfo: { flex: 1, marginLeft: 15 },
  txType: { fontSize: 15, fontWeight: '700', color: '#333' },
  txDate: { fontSize: 12, color: '#AAA', marginTop: 2 },
  txAmountBox: { alignItems: 'flex-end' },
  txAmount: { fontSize: 16, fontWeight: '800' },

  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'flex-end' },
  modalContent: { backgroundColor: '#FFF', borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 30, minHeight: SCREEN_HEIGHT * 0.7 },
  modalHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 30 },
  modalTitle: { fontSize: 24, fontWeight: '900' },
  closeModal: { fontSize: 20, color: '#888' },
  
  inputLabel: { fontSize: 14, fontWeight: '700', color: '#888', marginBottom: 12 },
  amountInput: { fontSize: 40, fontWeight: '900', color: '#0A0A0A', borderBottomWidth: 2, borderColor: '#EEE', paddingBottom: 10, marginBottom: 30 },

  paymentMethods: { marginBottom: 30 },
  methodTitle: { fontSize: 14, fontWeight: '700', color: '#888', marginBottom: 15 },
  methodItem: { flexDirection: 'row', alignItems: 'center', gap: 15, paddingVertical: 15, borderBottomWidth: 1, borderColor: '#F0F0F0' },
  methodIcon: { fontSize: 20 },
  methodLabel: { flex: 1, fontSize: 16, fontWeight: '600', color: '#333' },
  methodRadio: { width: 20, height: 20, borderRadius: 10, borderWidth: 2, borderColor: '#EEE' },
  methodRadioActive: { width: 20, height: 20, borderRadius: 10, borderWidth: 6, borderColor: Colors.brand.primary },

  payBtn: { marginTop: 'auto' },
  payGradient: { height: 64, borderRadius: BorderRadius.xl, alignItems: 'center', justifyContent: 'center' },
  payText: { color: '#FFF', fontSize: 18, fontWeight: '900' },
  secureText: { textAlign: 'center', fontSize: 12, color: '#AAA', marginTop: 20 },
});
