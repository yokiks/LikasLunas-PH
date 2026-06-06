import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { MaterialCommunityIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import HerbalLibraryScreen from '../screens/HerbalLibraryScreen';
import SymptomCheckerScreen from '../screens/SymptomCheckerScreen';
import HerbalQuizScreen from '../screens/HerbalQuizScreen';
import AboutScreen from '../screens/AboutScreen';
import HerbDetailScreen from '../screens/HerbDetailScreen';
import SafetyAlertsScreen from '../screens/SafetyAlertsScreen';
import HandlingGuideScreen from '../screens/HandlingGuideScreen';
import PreparationGuideScreen from '../screens/PreparationGuideScreen';
import HealthEducationScreen from '../screens/HealthEducationScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#1B5E20',
        tabBarInactiveTintColor: '#7C7C7C',
        tabBarStyle: {
          backgroundColor: '#FFFFFF',
          borderTopWidth: 0,
          elevation: 8,
          height: 70,
          paddingBottom: 8,
        },
        tabBarIcon: ({ color, size }) => {
          if (route.name === 'Home') return <Ionicons name="home-sharp" size={size} color={color} />;
          if (route.name === 'Library') return <MaterialCommunityIcons name="leaf-circle" size={size} color={color} />;
          if (route.name === 'Symptom') return <FontAwesome5 name="heartbeat" size={size} color={color} />;
          if (route.name === 'Quiz') return <MaterialCommunityIcons name="brain" size={size} color={color} />;
          if (route.name === 'About') return <Ionicons name="information-circle" size={size} color={color} />;
          return null;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Library" component={HerbalLibraryScreen} options={{ title: 'Herbal Library' }} />
      <Tab.Screen name="Symptom" component={SymptomCheckerScreen} options={{ title: 'Symptom Checker' }} />
      <Tab.Screen name="Quiz" component={HerbalQuizScreen} options={{ title: 'Herbal Quiz' }} />
      <Tab.Screen name="About" component={AboutScreen} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Main" component={MainTabs} />
        <Stack.Screen name="HerbDetail" component={HerbDetailScreen} />
        <Stack.Screen name="SafetyAlerts" component={SafetyAlertsScreen} />
        <Stack.Screen name="HandlingGuide" component={HandlingGuideScreen} />
        <Stack.Screen name="PreparationGuide" component={PreparationGuideScreen} />
        <Stack.Screen name="HealthEducation" component={HealthEducationScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
