import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';

export default function HomeScreen() {
  const { name } = useLocalSearchParams();
  const router = useRouter();

  return (
    <View style={styles.container}>
      <View style={styles.welcomeBox}>
        <Text style={styles.emoji}>🛡️</Text>
        <Text style={styles.welcomeText}>Welcome, {name || 'User'}!</Text>
        <Text style={styles.info}>Akses Secure Guard Aktif.</Text>
        
        <TouchableOpacity style={styles.logoutBtn} onPress={() => router.replace('/')}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  welcomeBox: { alignItems: 'center', padding: 30, borderRadius: 20, backgroundColor: '#f0f4f8' },
  emoji: { fontSize: 50, marginBottom: 10 },
  welcomeText: { fontSize: 24, fontWeight: 'bold', color: '#333' },
  info: { fontSize: 14, color: '#4caf50', marginTop: 5, fontWeight: '600' },
  logoutBtn: { marginTop: 40, padding: 10, borderBottomWidth: 1, borderBottomColor: 'red' },
  logoutText: { color: 'red', fontWeight: 'bold' }
});