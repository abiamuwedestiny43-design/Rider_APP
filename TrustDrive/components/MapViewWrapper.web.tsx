import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export const PROVIDER_GOOGLE = 'google';

export function Marker({ children, style }: { children?: React.ReactNode; style?: any }) {
    return <View style={[styles.marker, style]}>{children}</View>;
}

export function Polyline({ children, style }: { children?: React.ReactNode; style?: any }) {
    return <View style={[styles.polyline, style]}>{children}</View>;
}

export default function MapView({ children, style }: { children?: React.ReactNode; style?: any }) {
    return (
        <View style={[styles.container, style]}>
            <Text style={styles.placeholder}>Map is unavailable on web.</Text>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#E5E5E5',
    },
    placeholder: {
        color: '#333',
        fontSize: 14,
        padding: 12,
        textAlign: 'center',
    },
    marker: {
        position: 'absolute',
    },
    polyline: {
        position: 'absolute',
    },
});
