import { StatusBar, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import { RootStack } from './src/navigations/RootStack';
import { NavigationContainer } from '@react-navigation/native';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

export const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <NavigationContainer>
        <RootStack />
        <StatusBar barStyle={'dark-content'} />
      </NavigationContainer>
    </QueryClientProvider>
  );
};

export default App;

const styles = StyleSheet.create({});
