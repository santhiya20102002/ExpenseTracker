import React from 'react';
import {StatusBar} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import {SafeAreaProvider, useSafeAreaInsets} from 'react-native-safe-area-context';
import {AppProvider, useApp} from './src/context/AppContext';
import Icon from './src/components/Icon';
import PinScreen from './src/screens/PinScreen';
import Dashboard from './src/screens/Dashboard';
import Transactions from './src/screens/Transactions';
import AddTransaction from './src/screens/AddTransaction';
import Categories from './src/screens/Categories';
import Analytics from './src/screens/Analytics';
import Budget from './src/screens/Budget';
import Settings from './src/screens/Settings';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const icons: Record<string, string> = {
  Home: 'home',
  Transactions: 'list',
  Analytics: 'chart',
  Budget: 'target',
  Settings: 'settings',
};

function Tabs(): React.JSX.Element {
  const {t} = useApp();
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={({route}) => ({
        headerStyle: {backgroundColor: t.bg},
        headerShadowVisible: false,
        headerTintColor: t.text,
        headerTitleStyle: {fontWeight: '800', fontSize: 22},
        headerTitleAlign: 'left',
        tabBarStyle: {backgroundColor: t.card, borderTopColor: t.border, height: 60 + insets.bottom, paddingBottom: insets.bottom + 6, paddingTop: 6},
        tabBarActiveTintColor: t.primary,
        tabBarInactiveTintColor: t.sub,
        tabBarLabelStyle: {fontSize: 11, fontWeight: '600'},
        tabBarIcon: ({color}) => <Icon name={icons[route.name]} color={color} size={22} />,
      })}>
      <Tab.Screen name="Home" component={Dashboard} options={{headerShown: false}} />
      <Tab.Screen name="Transactions" component={Transactions} />
      <Tab.Screen name="Analytics" component={Analytics} />
      <Tab.Screen name="Budget" component={Budget} />
      <Tab.Screen name="Settings" component={Settings} />
    </Tab.Navigator>
  );
}

function Root(): React.JSX.Element | null {
  const {ready, unlocked, t, dark} = useApp();
  if (!ready) {
    return null;
  }
  if (!unlocked) {
    return (
      <>
        <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} backgroundColor={t.bg} />
        <PinScreen />
      </>
    );
  }
  return (
    <>
      <StatusBar barStyle={dark ? 'light-content' : 'dark-content'} backgroundColor={t.bg} />
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerStyle: {backgroundColor: t.bg},
            headerShadowVisible: false,
            headerTintColor: t.text,
            headerTitleStyle: {fontWeight: '700'},
          }}>
          <Stack.Screen name="Main" component={Tabs} options={{headerShown: false}} />
          <Stack.Screen
            name="AddTransaction"
            component={AddTransaction}
            options={({route}: any) => ({
              title: route.params?.txn ? 'Edit transaction' : 'New transaction',
            })}
          />
          <Stack.Screen name="Categories" component={Categories} options={{title: 'Categories'}} />
        </Stack.Navigator>
      </NavigationContainer>
    </>
  );
}

export default function App(): React.JSX.Element {
  return (
    <SafeAreaProvider>
      <AppProvider>
        <Root />
      </AppProvider>
    </SafeAreaProvider>
  );
}