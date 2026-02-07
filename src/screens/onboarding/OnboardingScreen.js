import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Alert } from 'react-native';
import { StatusBar } from 'expo-status-bar';

// TODO: Integrate with Supabase to fetch sports and save user preferences
// AC1: Branş ve Seviye Odaklı Kayıt - User must select sport, position, skill level

const SAMPLE_SPORTS = [
    { id: 1, name: 'Futbol', icon: '⚽' },
    { id: 2, name: 'Basketbol', icon: '🏀' },
    { id: 3, name: 'Tenis', icon: '🎾' },
    { id: 4, name: 'Voleybol', icon: '🏐' },
];

const SKILL_LEVELS = [
    { id: 'beginner', name: 'Başlangıç', description: 'Yeni başladım', color: '#8B4513' },
    { id: 'intermediate', name: 'Orta', description: 'Düzenli oynuyorum', color: '#C0C0C0' },
    { id: 'advanced', name: 'İleri', description: 'Deneyimliyim', color: '#FFD700' },
    { id: 'expert', name: 'Uzman', description: 'Yarı-profesyonel', color: '#E5E4E2' },
];

export default function OnboardingScreen({ navigation }) {
    const [currentStep, setCurrentStep] = useState(1);
    const [selectedSport, setSelectedSport] = useState(null);
    const [selectedPosition, setSelectedPosition] = useState(null);
    const [selectedSkillLevel, setSelectedSkillLevel] = useState(null);

    const handleNext = () => {
        if (currentStep === 1 && !selectedSport) {
            Alert.alert('Eksik Bilgi', 'Lütfen bir branş seçiniz');
            return;
        }
        if (currentStep === 2 && !selectedPosition) {
            Alert.alert('Eksik Bilgi', 'Lütfen bir mevki seçiniz');
            return;
        }
        if (currentStep === 3 && !selectedSkillLevel) {
            Alert.alert('Eksik Bilgi', 'Lütfen seviyenizi seçiniz');
            return;
        }

        if (currentStep < 3) {
            setCurrentStep(currentStep + 1);
        } else {
            handleComplete();
        }
    };

    const handleComplete = async () => {
        // TODO: Save user preferences to Supabase (User_Sports table)
        // TODO: Update user profile with onboarding_completed = true
        console.log('Onboarding completed:', {
            sport: selectedSport,
            position: selectedPosition,
            skillLevel: selectedSkillLevel,
        });

        Alert.alert(
            'Tebrikler!',
            'Profiliniz oluşturuldu. Şimdi maçları keşfedebilirsiniz.',
            [{
                text: 'Başla', onPress: () => {
                    // TODO: Navigate to Home after auth state update
                    console.log('Navigate to Home');
                }
            }]
        );
    };

    const renderStepContent = () => {
        switch (currentStep) {
            case 1:
                return (
                    <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>Hangi branşı oynuyorsunuz?</Text>
                        <Text style={styles.stepSubtitle}>Birden fazla branş seçebilirsiniz</Text>

                        <View style={styles.optionsGrid}>
                            {SAMPLE_SPORTS.map(sport => (
                                <TouchableOpacity
                                    key={sport.id}
                                    style={[
                                        styles.sportCard,
                                        selectedSport?.id === sport.id && styles.sportCardSelected,
                                    ]}
                                    onPress={() => setSelectedSport(sport)}
                                >
                                    <Text style={styles.sportIcon}>{sport.icon}</Text>
                                    <Text style={styles.sportName}>{sport.name}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                );

            case 2:
                return (
                    <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>Mevkiniz nedir?</Text>
                        <Text style={styles.stepSubtitle}>
                            {selectedSport?.name} için tercih ettiğiniz mevki
                        </Text>

                        <View style={styles.optionsList}>
                            {/* TODO: Dynamically load positions based on selected sport */}
                            {['Kaleci', 'Defans', 'Orta Saha', 'Forvet'].map((position, idx) => (
                                <TouchableOpacity
                                    key={idx}
                                    style={[
                                        styles.positionCard,
                                        selectedPosition === position && styles.positionCardSelected,
                                    ]}
                                    onPress={() => setSelectedPosition(position)}
                                >
                                    <Text style={styles.positionName}>{position}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                );

            case 3:
                return (
                    <View style={styles.stepContent}>
                        <Text style={styles.stepTitle}>Seviyeniz nedir?</Text>
                        <Text style={styles.stepSubtitle}>
                            Daha dengeli maçlar için seviyenizi seçin
                        </Text>

                        <View style={styles.optionsList}>
                            {SKILL_LEVELS.map(level => (
                                <TouchableOpacity
                                    key={level.id}
                                    style={[
                                        styles.levelCard,
                                        selectedSkillLevel?.id === level.id && styles.levelCardSelected,
                                    ]}
                                    onPress={() => setSelectedSkillLevel(level)}
                                >
                                    <View style={[styles.levelBadge, { backgroundColor: level.color }]} />
                                    <View style={styles.levelInfo}>
                                        <Text style={styles.levelName}>{level.name}</Text>
                                        <Text style={styles.levelDescription}>{level.description}</Text>
                                    </View>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>
                );
        }
    };

    return (
        <View style={styles.container}>
            <StatusBar style="auto" />

            <ScrollView style={styles.scrollView} contentContainerStyle={styles.contentContainer}>
                {/* Progress Indicator */}
                <View style={styles.progressBar}>
                    {[1, 2, 3].map(step => (
                        <View
                            key={step}
                            style={[
                                styles.progressDot,
                                currentStep >= step && styles.progressDotActive,
                            ]}
                        />
                    ))}
                </View>

                {renderStepContent()}
            </ScrollView>

            {/* Navigation Buttons */}
            <View style={styles.footer}>
                {currentStep > 1 && (
                    <TouchableOpacity
                        style={styles.backButton}
                        onPress={() => setCurrentStep(currentStep - 1)}
                    >
                        <Text style={styles.backButtonText}>Geri</Text>
                    </TouchableOpacity>
                )}

                <TouchableOpacity
                    style={[styles.nextButton, currentStep === 1 && styles.nextButtonFull]}
                    onPress={handleNext}
                >
                    <Text style={styles.nextButtonText}>
                        {currentStep === 3 ? 'Tamamla' : 'Devam'}
                    </Text>
                </TouchableOpacity>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
    },
    scrollView: {
        flex: 1,
    },
    contentContainer: {
        padding: 24,
    },
    progressBar: {
        flexDirection: 'row',
        justifyContent: 'center',
        gap: 12,
        marginBottom: 32,
    },
    progressDot: {
        width: 32,
        height: 4,
        backgroundColor: '#ddd',
        borderRadius: 2,
    },
    progressDotActive: {
        backgroundColor: '#1a73e8',
    },
    stepContent: {
        flex: 1,
    },
    stepTitle: {
        fontSize: 28,
        fontWeight: 'bold',
        marginBottom: 8,
        color: '#333',
    },
    stepSubtitle: {
        fontSize: 16,
        color: '#666',
        marginBottom: 32,
    },
    optionsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: 16,
    },
    sportCard: {
        flex: 1,
        minWidth: '45%',
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        padding: 24,
        alignItems: 'center',
        borderWidth: 2,
        borderColor: 'transparent',
    },
    sportCardSelected: {
        borderColor: '#1a73e8',
        backgroundColor: '#e8f0fe',
    },
    sportIcon: {
        fontSize: 48,
        marginBottom: 8,
    },
    sportName: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    optionsList: {
        gap: 12,
    },
    positionCard: {
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        padding: 20,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    positionCardSelected: {
        borderColor: '#1a73e8',
        backgroundColor: '#e8f0fe',
    },
    positionName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
    },
    levelCard: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: 12,
        padding: 20,
        gap: 16,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    levelCardSelected: {
        borderColor: '#1a73e8',
        backgroundColor: '#e8f0fe',
    },
    levelBadge: {
        width: 48,
        height: 48,
        borderRadius: 24,
    },
    levelInfo: {
        flex: 1,
    },
    levelName: {
        fontSize: 18,
        fontWeight: '600',
        color: '#333',
        marginBottom: 4,
    },
    levelDescription: {
        fontSize: 14,
        color: '#666',
    },
    footer: {
        flexDirection: 'row',
        padding: 24,
        gap: 12,
        borderTopWidth: 1,
        borderTopColor: '#eee',
    },
    backButton: {
        flex: 1,
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: '#ddd',
    },
    backButtonText: {
        color: '#333',
        fontSize: 16,
        fontWeight: '600',
    },
    nextButton: {
        flex: 2,
        backgroundColor: '#1a73e8',
        padding: 16,
        borderRadius: 8,
        alignItems: 'center',
    },
    nextButtonFull: {
        flex: 1,
    },
    nextButtonText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
});
