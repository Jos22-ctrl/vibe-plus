import { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StatusBar } from 'expo-status-bar';
import { useAuthStore } from './src/stores/authStore';
import { LoginScreen } from './src/screens/auth/LoginScreen';
import { RegisterScreen } from './src/screens/auth/RegisterScreen';
import { FeedScreen } from './src/screens/feed/FeedScreen';
import { ProfileScreen } from './src/screens/profile/ProfileScreen';
import { SearchScreen } from './src/screens/search/SearchScreen';
import { ChatScreen } from './src/screens/chat/ChatScreen';
import { ConversationsScreen } from './src/screens/chat/ConversationsScreen';
import { SettingsScreen } from './src/screens/settings/SettingsScreen';
import { CreateStoryScreen } from './src/screens/stories/CreateStoryScreen';
import { Home, Search, PlusCircle, MessageCircle, User } from 'lucide-react';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function AuthStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Register" component={RegisterScreen} />
    </Stack.Navigator>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let Icon;
          switch (route.name) {
            case 'Feed': Icon = Home; break;
            case 'Search': Icon = Search; break;
            case 'Create': Icon = PlusCircle; break;
            case 'Chat': Icon = MessageCircle; break;
            case 'Profile': Icon = User; break;
            default: Icon = Home;
          }
          return <Icon size={size} color={color} />;
        },
        tabBarActiveTintColor: '#3b82f6',
        tabBarInactiveTintColor: 'gray',
      })}
    >
      <Tab.Screen name="Feed" component={FeedScreen} />
      <Tab.Screen name="Search" component={SearchScreen} />
      <Tab.Screen name="Create" component={CreateStoryScreen} />
      <Tab.Screen name="Chat" component={ConversationsScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

function AppNavigator() {
  const { isAuthenticated, isLoading, initialize } = useAuthStore();

  useEffect(() => {
    initialize();
  }, []);

  if (isLoading) {
    return null;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {!isAuthenticated ? (
          <Stack.Screen name="Auth" component={AuthStack} />
        ) : (
          <>
            <Stack.Screen name="Main" component={MainTabs} />
            <Stack.Screen name="ChatConversation" component={ChatScreen} />
            <Stack.Screen name="Settings" component={SettingsScreen} />
          </>
        )}
      </Stack.Navigator>
      <StatusBar style="auto" />
    </NavigationContainer>
  );
}

export default function App() {
  return <AppNavigator />;
}
