import React from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

// Existing Screens
import DashboardScreen from './screens/DashboardScreen';
import NodeDetailScreen from './screens/NodeDetailScreen';
import AlertsScreen from './screens/AlertsScreen';
import TransfersScreen from './screens/TransfersScreen';

// ✅ New Screens
import HistoryScreen from './screens/HistoryScreen';
import AnalyticsScreen from './screens/AnalyticsScreen';
import MapScreen from './screens/MapScreen';
import ProfileScreen from './screens/ProfileScreen';
import AdminScreen from './screens/AdminScreen';

// ✅ Auth Screens
import LoginScreen from './screens/Auth/LoginScreen';
import RegisterScreen from './screens/Auth/RegisterScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator 
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ color, size }) => {
          let name = 'home';
          if (route.name === 'Dashboard') name = 'view-dashboard';
          if (route.name === 'Alerts') name = 'bell-alert';
          if (route.name === 'Transfers') name = 'repeat';
          if (route.name === 'History') name = 'history';
          if (route.name === 'Analytics') name = 'chart-line';
          if (route.name === 'Map') name = 'map-marker';
          if (route.name === 'Profile') name = 'account';
          if (route.name === 'Admin') name = 'shield-account';
          return <Icon name={name} color={color} size={size} />;
        }
      })}
    >
      {/* Existing Tabs */}
      <Tab.Screen name="Dashboard" component={DashboardScreen} />
      <Tab.Screen name="Alerts" component={AlertsScreen} />
      <Tab.Screen name="Transfers" component={TransfersScreen} />

      {/* ✅ New Tabs */}
      <Tab.Screen name="History" component={HistoryScreen} />
      <Tab.Screen name="Analytics" component={AnalyticsScreen} />
      <Tab.Screen name="Map" component={MapScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="Admin" component={AdminScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {/* ✅ Start from Login */}
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="Register" component={RegisterScreen} />

          {/* Main App after login */}
          <Stack.Screen name="Main" component={MainTabs} />
          <Stack.Screen name="NodeDetail" component={NodeDetailScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
