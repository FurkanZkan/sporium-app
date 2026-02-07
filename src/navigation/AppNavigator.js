import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Auth screens
import LoginScreen from '../screens/auth/LoginScreen';
import RegisterScreen from '../screens/auth/RegisterScreen';
import OnboardingScreen from '../screens/onboarding/OnboardingScreen';

// Main app screens (placeholders for now)
import HomeScreen from '../screens/main/HomeScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
    // TODO: Add auth state management using Supabase Auth
    // const [user, setUser] = useState(null);
    // const [loading, setLoading] = useState(true);

    // For now, default to auth flow
    const isAuthenticated = false;
    const hasCompletedOnboarding = false;

    return (
        <NavigationContainer>
            <Stack.Navigator
                screenOptions={{
                    headerShown: false,
                }}
            >
                {!isAuthenticated ? (
                    // Auth Stack
                    <>
                        <Stack.Screen name="Login" component={LoginScreen} />
                        <Stack.Screen name="Register" component={RegisterScreen} />
                    </>
                ) : !hasCompletedOnboarding ? (
                    // Onboarding Stack
                    <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                ) : (
                    // Main App Stack
                    <Stack.Screen name="Home" component={HomeScreen} />
                )}
            </Stack.Navigator>
        </NavigationContainer>
    );
}
