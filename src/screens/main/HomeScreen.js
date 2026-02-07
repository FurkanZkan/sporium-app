import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// TODO: This is a placeholder for the main home screen
// Will be replaced with match discovery map/list view (M3)

export default function HomeScreen() {
    return (
        <View style={styles.container}>
            <StatusBar style="auto" />
            <Text style={styles.title}>Sporium Ana Sayfa</Text>
            <Text style={styles.subtitle}>
                🚧 Yakında: Konum Bazlı Maç Keşfi (M3)
            </Text>
            <Text style={styles.info}>
                {'\n'}• Harita görünümü (Mapbox){'\n'}
                • Maç listesi{'\n'}
                • Filtreleme (branş, seviye){'\n'}
                • Maç oluşturma{'\n'}
            </Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#fff',
        padding: 24,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        marginBottom: 16,
        color: '#1a73e8',
    },
    subtitle: {
        fontSize: 18,
        color: '#666',
        marginBottom: 24,
    },
    info: {
        fontSize: 16,
        color: '#333',
        lineHeight: 24,
    },
});
