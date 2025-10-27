import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, StatusBar } from 'react-native';
import { useRouter } from 'expo-router';
import { useTheme } from '../context/ThemeContext';

export default function Home() {
	const router = useRouter();
	const { theme, isDark, toggleTheme, mode } = useTheme();

	return (
		<View style={[styles.container, { backgroundColor: theme.background }]}>
			<StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />
			<Text style={[styles.title, { color: theme.text }]}>Welcome to Theme Demo</Text>

			<View style={styles.row}>
				<Text style={[styles.label, { color: theme.text }]}>Current mode: {mode}</Text>
				<Switch value={isDark} onValueChange={toggleTheme} thumbColor={theme.primary} />
			</View>

			<TouchableOpacity
				style={[styles.button, { backgroundColor: theme.primary }]}
				onPress={() => router.push('/profile')}
			>
				<Text style={[styles.buttonText, { color: '#fff' }]}>Go to Profile</Text>
			</TouchableOpacity>

			<TouchableOpacity
				style={[styles.button, { backgroundColor: theme.primary }]}
				onPress={() => router.push('/settings')}
			>
				<Text style={[styles.buttonText, { color: '#fff' }]}>Go to Settings</Text>
			</TouchableOpacity>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		alignItems: 'center',
		justifyContent: 'center',
		padding: 20,
	},
	title: {
		fontSize: 24,
		fontWeight: '600',
		marginBottom: 20,
	},
	row: {
		flexDirection: 'row',
		alignItems: 'center',
		marginBottom: 24,
	},
	label: {
		fontSize: 16,
		marginRight: 12,
	},
	button: {
		paddingVertical: 12,
		paddingHorizontal: 20,
		borderRadius: 8,
		marginTop: 12,
		width: '60%',
		alignItems: 'center',
	},
	buttonText: {
		fontSize: 16,
		fontWeight: '600',
	},
});
