import React from 'react';
import { createNativeStackNavigator, NativeStackNavigationOptions } from '@react-navigation/native-stack';
import AppNameScreen from '../screens/AppNameScreen';
import BrandScreen from '../screens/BrandScreen';
import SignInScreen from '../screens/SignInScreen';
import SignUpScreen from '../screens/SignUpScreen';
import HomeScreen from '../screens/HomeScreen';

export type RootStackParamList = {
  AppName: undefined;
  Brand: undefined;
  SignIn: undefined;
  SignUp: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const authScreenOptions: NativeStackNavigationOptions = {
  headerShown: false,
};

const RootNavigator: React.FC = () => {
  return (
    <Stack.Navigator initialRouteName="AppName">
      <Stack.Screen
        name="AppName"
        component={AppNameScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Brand"
        component={BrandScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="SignIn"
        component={SignInScreen}
        options={authScreenOptions}
      />
      <Stack.Screen
        name="SignUp"
        component={SignUpScreen}
        options={authScreenOptions}
      />
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: true,
          title: 'Striker Edge',
        }}
      />
    </Stack.Navigator>
  );
};

export default RootNavigator;




