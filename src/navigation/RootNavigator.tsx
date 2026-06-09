import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {HomeScreen} from '../screens/HomeScreen';
import {RecordingFlowScreen} from '../screens/RecordingFlowScreen';

export type RootStackParams = {
  Home: undefined;
  RecordingFlow: undefined;
};

const Stack = createStackNavigator<RootStackParams>();

export function RootNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        component={HomeScreen}
        name="Home"
        options={{title: 'Home'}}
      />
      <Stack.Screen
        component={RecordingFlowScreen}
        name="RecordingFlow"
        options={{title: 'Recording Flow'}}
      />
    </Stack.Navigator>
  );
}
