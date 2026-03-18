import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useState } from 'react';

export default function Settings() {
  const [isDark, setIsDark] = useState(true);
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>
      
      {/* 👤 Profile */}
      <View style={styles.card}>
        <Text style={styles.heading}>👤 Profile</Text>
        <Text style={styles.text}>Aishwarya Krishna</Text>
        <Text style={styles.subText}>Premium User 🎧</Text>
      </View>

      {/* 🎵 Preferences */}
      <View style={styles.card}>
        <Text style={styles.heading}>🎵 Preferences</Text>

        <View style={styles.row}>
          <Text style={styles.text}>Dark Mode</Text>
          <Switch
            value={isDark}
            onValueChange={setIsDark}
            thumbColor="#1DB954"
          />
        </View>

        <View style={styles.row}>
          <Text style={styles.text}>High Quality Streaming</Text>
          <Text style={styles.value}>320 kbps</Text>
        </View>
      </View>

      {/* 🔔 Notifications */}
      <View style={styles.card}>
        <Text style={styles.heading}>🔔 Notifications</Text>

        <View style={styles.row}>
          <Text style={styles.text}>Push Notifications</Text>
          <Switch
            value={notifications}
            onValueChange={setNotifications}
            thumbColor="#1DB954"
          />
        </View>
      </View>

      {/* ℹ️ About */}
      <View style={styles.card}>
        <Text style={styles.heading}>ℹ️ About</Text>
        <Text style={styles.subText}>Music App v1.0</Text>
        <Text style={styles.subText}>Built with React Native 🚀</Text>
      </View>

      {/* 🚪 Logout */}
      <TouchableOpacity style={styles.logoutBtn}>
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffff',
    padding: 16,
  },

  card: {
    backgroundColor: '#f4f4f4',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
  },

  heading: {
    color: '#1DB954',
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
  },

  text: {
    color: 'Black',
    fontSize: 14,
  },

  subText: {
    color: '#aaa',
    marginTop: 4,
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 10,
  },

  value: {
    color: '#1DB954',
    fontWeight: '600',
  },

  logoutBtn: {
    marginTop: 20,
    backgroundColor: '#1DB954',
    padding: 14,
    borderRadius: 30,
    alignItems: 'center',
  },

  logoutText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 16,
  },
});