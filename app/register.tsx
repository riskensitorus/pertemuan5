import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function RegisterScreen() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', email: '', phone: '', pass: '', confirmPass: '' });

  const handleRegister = () => {
    const { name, email, phone, pass, confirmPass } = form;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9]+$/;

    if (!name || !email || !phone || !pass || !confirmPass) {
      return Alert.alert("Error", "Semua kolom wajib diisi!");
    }
    if (!emailRegex.test(email)) {
      return Alert.alert("Security Check", "Email tidak valid!");
    }
    if (!phoneRegex.test(phone) || phone.length < 10) {
      return Alert.alert("Security Check", "Phone harus angka & minimal 10 digit!");
    }
    if (pass !== confirmPass) {
      return Alert.alert("Security Check", "Konfirmasi Password tidak cocok!");
    }

    Alert.alert("Sukses", "Akun terdaftar!");
    router.replace({ pathname: '/home', params: { name: name } });
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Create Account 🛰️</Text>
        
        <TextInput placeholder="Nama Lengkap" style={styles.input} onChangeText={(v) => setForm({...form, name: v})} />
        <TextInput placeholder="Email" style={styles.input} keyboardType="email-address" autoCapitalize="none" onChangeText={(v) => setForm({...form, email: v})} />
        <TextInput placeholder="Phone (Min. 10 Digit)" style={styles.input} keyboardType="numeric" onChangeText={(v) => setForm({...form, phone: v})} />
        <TextInput placeholder="Password" style={styles.input} secureTextEntry onChangeText={(v) => setForm({...form, pass: v})} />
        <TextInput placeholder="Confirm Password" style={styles.input} secureTextEntry onChangeText={(v) => setForm({...form, confirmPass: v})} />
        
        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>DAFTAR</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.linkText}>Sudah punya akun? Login</Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 25, backgroundColor: '#f5f5f5' },
  title: { fontSize: 28, fontWeight: 'bold', marginBottom: 30, textAlign: 'center', color: '#1565c0' },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 10, marginBottom: 12, borderWidth: 1, borderColor: '#ccc' },
  button: { backgroundColor: '#1565c0', padding: 15, borderRadius: 10, alignItems: 'center', marginTop: 15 },
  buttonText: { color: '#fff', fontWeight: 'bold' },
  linkText: { marginTop: 20, color: '#666', textAlign: 'center' }
});