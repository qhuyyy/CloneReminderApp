import HomeScreen from '../screens/HomeScreen';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CreateUpdateScreen from '../screens/CreateUpdateScreen';

export type RootStackParamList = {
  Home: undefined;
  CreateUpdate: { id?: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="CreateUpdate"
        component={CreateUpdateScreen}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
}
