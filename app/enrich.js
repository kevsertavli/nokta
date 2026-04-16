import React, { useEffect, useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, ScrollView, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { router } from 'expo-router';
import { useIdeaStore } from '../store/ideaStore';
import { generateQuestions, generateSpec } from '../services/aiService';

export default function EnrichScreen() {
  const { coreIdea, answers, setAnswer, setSpec } = useIdeaStore();
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    async function load() {
      setLoading(true);
      const q = await generateQuestions(coreIdea);
      setQuestions(q);
      setLoading(false);
    }
    load();
  }, [coreIdea]);

  const handleGenerate = async () => {
    setGenerating(true);
    const specResult = await generateSpec(coreIdea, answers);
    setSpec(specResult);
    setGenerating(false);
    router.push('/spec');
  };

  const allAnswered = questions.length > 0 && questions.every(q => answers[q.id]?.trim());

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#8B5CF6" />
        <Text style={styles.loadingText}>AI is analyzing your dot...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <Text style={styles.title}>Engineering Check</Text>
        <Text style={styles.subtitle}>The AI needs a bit more context to generate a flawless spec.</Text>

        {questions.map((q, index) => (
          <View key={q.id} style={styles.questionCard}>
            <Text style={styles.questionText}>
              <Text style={styles.questionNumber}>{index + 1}. </Text>
              {q.text}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="Your answer..."
              placeholderTextColor="#52525B"
              value={answers[q.id] || ''}
              onChangeText={(text) => setAnswer(q.id, text)}
              multiline
            />
          </View>
        ))}

        <TouchableOpacity 
          style={[styles.button, !allAnswered && styles.buttonDisabled]} 
          onPress={handleGenerate}
          disabled={!allAnswered || generating}
          activeOpacity={0.8}
        >
          {generating ? (
             <ActivityIndicator color="#FFF" />
          ) : (
             <Text style={styles.buttonText}>Generate Spec</Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  centerContainer: { flex: 1, backgroundColor: '#000000', justifyContent: 'center', alignItems: 'center' },
  loadingText: { color: '#A1A1AA', marginTop: 16, fontSize: 16 },
  scrollContent: { padding: 24, paddingBottom: 60 },
  title: { fontSize: 32, fontWeight: '800', color: '#FFFFFF', marginBottom: 8 },
  subtitle: { fontSize: 16, color: '#A1A1AA', marginBottom: 24, lineHeight: 24 },
  questionCard: {
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: '#27272A',
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
  },
  questionText: { color: '#E4E4E7', fontSize: 16, fontWeight: '600', marginBottom: 12, lineHeight: 22 },
  questionNumber: { color: '#8B5CF6' },
  input: {
    backgroundColor: '#18181B',
    borderRadius: 10,
    padding: 14,
    color: '#FFFFFF',
    fontSize: 15,
    minHeight: 80,
    textAlignVertical: 'top',
    borderWidth: 1,
    borderColor: '#3F3F46',
  },
  button: {
    backgroundColor: '#8B5CF6',
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonDisabled: { backgroundColor: '#3F3F46', opacity: 0.7 },
  buttonText: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
});
