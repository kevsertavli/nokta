import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Share } from 'react-native';
import { useIdeaStore } from '../store/ideaStore';
import { router } from 'expo-router';

export default function SpecScreen() {
  const { spec, reset } = useIdeaStore();

  const handleShare = async () => {
    if (!spec) return;
    const textToShare = `
Nokta Spec \n
Problem: ${spec.problem}
User: ${spec.user}
Solution: ${spec.solution}
Scope: ${spec.scope}
Constraints: ${spec.constraints}
Differentiator: ${spec.differentiation}
    `.trim();

    try {
      await Share.share({ message: textToShare });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const handleReset = () => {
    reset();
    router.replace('/');
  };

  if (!spec) {
    return (
      <View style={styles.centerContainer}>
         <Text style={{color: 'white'}}>No spec found.</Text>
      </View>
    );
  }

  const sections = [
    { title: 'The Problem', content: spec.problem },
    { title: 'Target User', content: spec.user },
    { title: 'Core Solution', content: spec.solution },
    { title: 'MVP Scope', content: spec.scope },
    { title: 'Constraints', content: spec.constraints },
    { title: 'Why it wins', content: spec.differentiation },
  ];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Text style={styles.specTitle}>One Page Spec</Text>
            <TouchableOpacity onPress={handleShare} style={styles.shareButton}>
              <Text style={styles.shareButtonText}>Share</Text>
            </TouchableOpacity>
          </View>

          {sections.map((sec, idx) => (
            <View key={idx} style={styles.section}>
              <Text style={styles.sectionTitle}>{sec.title}</Text>
              <Text style={styles.sectionContent}>{sec.content}</Text>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.resetButton} onPress={handleReset}>
          <Text style={styles.resetButtonText}>Capture another Dot</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000000' },
  centerContainer: { flex: 1, backgroundColor: '#000000', justifyContent: 'center', alignItems: 'center' },
  scrollContent: { padding: 24, paddingBottom: 60 },
  card: {
    backgroundColor: '#121212',
    borderWidth: 1,
    borderColor: '#27272A',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#8B5CF6',
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.15,
    shadowRadius: 32,
    elevation: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 24,
    borderBottomWidth: 1,
    borderBottomColor: '#27272A',
    paddingBottom: 16,
  },
  specTitle: { fontSize: 24, fontWeight: '800', color: '#FFFFFF' },
  shareButton: {
    backgroundColor: '#8B5CF6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  shareButtonText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  section: { marginBottom: 20 },
  sectionTitle: { color: '#8B5CF6', fontSize: 13, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 6 },
  sectionContent: { color: '#E4E4E7', fontSize: 16, lineHeight: 24, fontWeight: '400' },
  resetButton: {
    marginTop: 32,
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#3F3F46',
  },
  resetButtonText: { color: '#A1A1AA', fontSize: 16, fontWeight: '600' },
});
