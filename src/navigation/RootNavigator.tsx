// src/navigation/RootNavigator.tsx
import React from 'react';
import { NavigationContainer, DefaultTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { theme } from '../theme';

// screens
import SplashScreen from '../screens/SplashScreen';
import HomePage from '../screens/HomePage';
import SignInPage from '../screens/SignInPage';
import SignupPage from '../screens/SignupPage';
import CategoryPage from '../screens/CategoryPage';
import DashboardPage from '../screens/DashboardPage';
import MessagesPage from '../screens/MessagesPage';
import AllUsersPage from '../screens/AllUsersPage';
import ProfilePage from '../screens/ProfilePage';
import DetailPage from '../screens/DetailPage';

const navTheme = {
  ...DefaultTheme,
  colors: { ...DefaultTheme.colors, background: theme.colors.bg },
};

const Root = createNativeStackNavigator();
const Auth = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AuthStack() {
  return (
    <Auth.Navigator screenOptions={{ headerShown: false }}>
      <Auth.Screen name="Splash" component={SplashScreen} />
      <Auth.Screen name="Home" component={HomePage} />
      <Auth.Screen name="SignIn" component={SignInPage} />
      <Auth.Screen name="SignUp" component={SignupPage} />
    </Auth.Navigator>
  );
}

function ClientTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Profile" // puedes cambiar a la que prefieras (Category no es tab)
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
          height: 62,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textDim,
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, string> = {
            Profile: 'account-circle',
            Dashboard: 'view-dashboard',
            Messages: 'message-text',
            AllUsers: 'account-multiple',
          };
          return <Icon name={map[route.name] || 'circle-outline'} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Profile" component={ProfilePage} />
      <Tab.Screen name="Dashboard" component={DashboardPage} />
      <Tab.Screen name="Messages" component={MessagesPage} />
      <Tab.Screen name="AllUsers" component={AllUsersPage} />
    </Tab.Navigator>
  );
}

function ProviderTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Dashboard" // prestador inicia en Dashboard
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: theme.colors.card,
          borderTopColor: theme.colors.border,
          height: 62,
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.textDim,
        tabBarIcon: ({ color, size }) => {
          const map: Record<string, string> = {
            Profile: 'account-circle',
            Dashboard: 'view-dashboard',
            Messages: 'message-text',
            AllUsers: 'account-multiple',
          };
          return <Icon name={map[route.name] || 'circle-outline'} color={color} size={size} />;
        },
      })}
    >
      <Tab.Screen name="Dashboard" component={DashboardPage} />
      <Tab.Screen name="Profile" component={ProfilePage} />
      <Tab.Screen name="Messages" component={MessagesPage} />
      <Tab.Screen name="AllUsers" component={AllUsersPage} />
    </Tab.Navigator>
  );
}

export default function RootNavigator({ isLogged, userRole }: { isLogged: boolean; userRole?: string }) {
  return (
    <NavigationContainer theme={navTheme}>
      <Root.Navigator screenOptions={{ headerShown: false }}>
        {!isLogged ? (
          // no autenticado -> auth stack
          <Root.Screen name="Auth" component={AuthStack} />
        ) : (
          // autenticado -> stack según role
          userRole === 'Prestador' ? (
            <Root.Screen name="Provider" component={ProviderTabs} />
          ) : (
            <Root.Screen name="Main" component={ClientTabs} />
          )
        )}

        {/* rutas que ambas sesiones deben poder abrir */}
        <Root.Screen name="Category" component={CategoryPage} />
        <Root.Screen name="Detail" component={DetailPage} />
      </Root.Navigator>
    </NavigationContainer>
  );
}

