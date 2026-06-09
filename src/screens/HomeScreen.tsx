import React from 'react';

import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

import { RootStackParams } from '../navigation/RootNavigator';

type Nav = StackNavigationProp<RootStackParams>;

export function HomeScreen() {
  const navigation = useNavigation<Nav>();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>RNGH v3 Crash Repro</Text>
      <Text style={styles.description}>
        Reproduces a Yoga layout assertion crash in RNGH v3's
        RNGestureHandlerDetectorShadowNode on Fabric (New Architecture).
      </Text>
      <Text style={styles.instructions}>
        {'Crash: react_native_assert failure\n'}
        {'YGNodeGetOwner(childYogaNode) == &yogaNode_\n'}
        {'file YogaLayoutableShadowNode.cpp, line 709\n\n'}
        {'Steps to reproduce:\n'}
        {'1. Tap "Go to Recording Flow"\n'}
        {'2. Tap "Start Recording" then "Stop" repeatedly\n'}
        {'   (crash around the 12th record)\n'}
        {'   OR\n'}
        {'3. Tap "Rapid Add 5 Rows" → "Hide Sheet"\n'}
        {'   → "Rapid Add 5 Rows"'}
      </Text>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('RecordingFlow')}>
        <Text style={styles.buttonText}>Go to Recording Flow →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  description: {
    fontSize: 14,
    color: '#444',
    marginBottom: 16,
    lineHeight: 20,
  },
  instructions: {
    fontSize: 13,
    color: '#666',
    marginBottom: 32,
    lineHeight: 22,
    backgroundColor: '#f5f5f5',
    padding: 12,
    borderRadius: 8,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
