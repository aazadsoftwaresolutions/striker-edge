import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DarkTheme as NavigationDarkTheme } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider as PaperProvider } from 'react-native-paper';
import RootNavigator from './src/navigation/RootNavigator';
import { darkTheme } from './src/theme/theme';

const queryClient = new QueryClient();

// Custom dark navigation theme matching our Royal Blue theme
const customNavigationTheme = {
  ...NavigationDarkTheme,
  colors: {
    ...NavigationDarkTheme.colors,
    primary: '#1E3A8A', // Royal Blue Matte
    background: '#0A0E27',
    card: '#1A1F3A',
    text: '#F3F4F6',
    border: '#1E40AF',
    notification: '#F59E0B',
  },
};

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider theme={darkTheme}>
        <NavigationContainer theme={customNavigationTheme}>
          <StatusBar style="light" />
          <RootNavigator />
        </NavigationContainer>
      </PaperProvider>
    </QueryClientProvider>
  );
}




