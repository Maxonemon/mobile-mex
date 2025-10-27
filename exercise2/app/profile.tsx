import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function Profile() {
  const router = useRouter();
  const { theme, isDark, toggleTheme, mode } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.header, { color: theme.text }]}>Profile</Text>

      <View style={[styles.card, { backgroundColor: theme.card }]}>
        <Text style={[styles.name, { color: theme.text }]}>Jane Doe</Text>
        <Text style={[styles.email, { color: theme.text }]}>jane.doe@example.com</Text>
      </View>

      <View style={styles.row}>
        <Text style={[styles.label, { color: theme.text }]}>Theme: {mode}</Text>
        <Switch value={isDark} onValueChange={toggleTheme} thumbColor={theme.primary} />
      </View>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: theme.primary }]}
        onPress={() => router.back()}
      >
        <Text style={[styles.buttonText, { color: '#fff' }]}>Back</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
  },
  header: {
    fontSize: 32,
    fontWeight: '700',
    marginTop: 20,
  },
  card: {
    marginTop: 24,
    width: '100%',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  name: {
    fontSize: 20,
    fontWeight: '600',
  },
  email: {
    marginTop: 8,
    fontSize: 14,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 24,
  },
  label: {
    marginRight: 12,
    fontSize: 16,
  },
  button: {
    marginTop: 32,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
