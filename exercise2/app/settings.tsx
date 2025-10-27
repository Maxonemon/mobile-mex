import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

const SETTINGS = [
  { id: '1', label: 'Notifications' },
  { id: '2', label: 'Use Cellular Data' },
  { id: '3', label: 'Privacy' },
  { id: '4', label: 'About' },
];

export default function Settings() {
  const router = useRouter();
  const { theme, isDark, toggleTheme, mode } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <Text style={[styles.header, { color: theme.text }]}>Settings</Text>

      <FlatList
        data={SETTINGS}
        keyExtractor={(i) => i.id}
        style={{ width: '100%', marginTop: 12 }}
        renderItem={({ item }) => (
          <View style={[styles.item, { backgroundColor: theme.card }]}> 
            <Text style={{ color: theme.text }}>{item.label}</Text>
          </View>
        )}
      />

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
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
  },
  item: {
    padding: 14,
    borderRadius: 8,
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  label: {
    marginRight: 12,
    fontSize: 16,
  },
  button: {
    marginTop: 24,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
});
