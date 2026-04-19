import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SelectionPortalScreen from '../screens/SelectionPortalScreen';
import SelectSessionScreen from '../screens/SelectSessionScreen';
import SelectDegreeScreen from '../screens/SelectDegreeScreen';
import SelectYearScreen from '../screens/SelectYearScreen';
import SelectStudentGroupScreen from '../screens/SelectStudentGroupScreen';
import InstructionsScreen from '../screens/InstructionsScreen';
import ScanStudentScreen from '../screens/ScanStudentScreen';
import AttendanceScreen from '../screens/AttendanceScreen';
import PerformanceEvaluationScreen from '../screens/PerformanceEvaluationScreen';
import PerformanceDetailScreen from '../screens/PerformanceDetailScreen';
import SessionBookedScreen from '../screens/SessionBookedScreen';

const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="SelectionPortal"
        screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
      >
        <Stack.Screen name="SelectionPortal" component={SelectionPortalScreen} />
        <Stack.Screen name="SelectSession" component={SelectSessionScreen} />
        <Stack.Screen name="SelectDegree" component={SelectDegreeScreen} />
        <Stack.Screen name="SelectYear" component={SelectYearScreen} />
        <Stack.Screen name="SelectStudentGroup" component={SelectStudentGroupScreen} />
        <Stack.Screen name="Instructions" component={InstructionsScreen} />
        <Stack.Screen name="ScanStudent" component={ScanStudentScreen} />
        <Stack.Screen name="Attendance" component={AttendanceScreen} />
        <Stack.Screen name="PerformanceEvaluation" component={PerformanceEvaluationScreen} />
        <Stack.Screen name="PerformanceDetail" component={PerformanceDetailScreen} />
        <Stack.Screen name="SessionBooked" component={SessionBookedScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
