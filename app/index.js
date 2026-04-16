import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { router } from 'expo-router';
import { useIdeaStore } from '../store/ideaStore';
import { StatusBar } from 'expo-status-bar';

export default function HomeScreen() {
  const [idea, setIdea] = useState('');
  const [isCapturing, setIsCapturing] = useState(false);
  const setCoreIdea = useIdeaStore((state) => state.setCoreIdea);

  const handleEnrich = () => {
    if (!idea.trim()) return;
    setIsCapturing(true);
    
    // Slight delay to fake processing vibe
    setTimeout(() => {
      setCoreIdea(idea);
      setIsCapturing(false);
      router.push('/enrich');
    }, 500);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <StatusBar style="light" />
      <View style={styles.content}>
        <View style={styles.headerContainer}>
          <Text style={styles.title}>Capture your <Text style={styles.highlight}>Dot</Text></Text>
          <Text style={styles.subtitle}>Raw thoughts into structured specs.</Text>
        </View>

        <View style={styles.card}>
          <TextInput
            style={styles.input}
            placeholder="What's your idea? (e.g. An app that connects local bakers with cafes...)"
            placeholderTextColor="#666"
            multiline
            numberOfLines={6}
            value={idea}
            onChangeText={setIdea}
            autoFocus
          />
        </View>

        <TouchableOpacity 
          style={[styles.button, !idea.trim() && styles.buttonDisabled]} 
          onPress={handleEnrich}
          disabled={!idea.trim() || isCapturing}
          activeOpacity={0.8}
        >
          {isCapturing ? (
             <ActivityIndicator color="#000" />
          ) : (
             <Text style={styles.buttonText}>Enrich Idea</Text>
          )}
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000000',
  },
  content: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },
  headerContainer: {
    marginBottom: 32,
  },
  title: {
    fontSize: 42,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: -1,
  },
  highlight: {
    color: '#8B5CF6', // Vibrant violet
  },
  subtitle: {
    fontSize: 16,
    color: '#A1A1AA',
    marginTop: 8,
    fontWeight: '400',
  },
  card: {
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: '#27272A',
    borderRadius: 20,
    padding: 20,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 24,
    elevation: 10,
    marginBottom: 32,
  },
  input: {
    color: '#FFFFFF',
    fontSize: 18,
    minHeight: 120,
    textAlignVertical: 'top',
    lineHeight: 26,
  },
  button: {
    backgroundColor: '#8B5CF6',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 8,
  },
  buttonDisabled: {
    backgroundColor: '#3F3F46',
    shadowOpacity: 0,
    elevation: 0,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
});
