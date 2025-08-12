import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { getReminders } from '../services/reminderService';
import ReminderListItem from '../components/ReminderListItem';
import { SafeAreaView } from 'react-native-safe-area-context';
import Entypo from 'react-native-vector-icons/Entypo';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigations/RootStack';

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, 'Home'>;

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const { data, isLoading, error } = useQuery({
    queryKey: ['reminders'],
    queryFn: () => getReminders(),
  });

  if (isLoading) {
    return <ActivityIndicator style={{ marginTop: '20%' }} />;
  }

  if (error) {
    return (
      <Text style={{ alignSelf: 'center', marginTop: '20%' }}>
        {error.message}
      </Text>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, marginHorizontal: 20 }}>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <ReminderListItem
            reminderItem={item}
            onEdit={() => navigation.navigate('CreateUpdate', { id: item.id })}
          />
        )}
        ListHeaderComponent={
          <Text
            style={{
              fontSize: 27,
              fontWeight: 'bold',
              letterSpacing: 0.5,
              color: '#FF8C00',
              marginBottom: 15,
            }}
          >
            Reminders
          </Text>
        }
        showsVerticalScrollIndicator={false}
      />
      <TouchableOpacity
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          gap: 5,
          marginTop: 10,
        }}
        onPress={() => navigation.navigate('CreateUpdate', {})}
      >
        <Entypo name="circle-with-plus" size={24} color="#FF8C00" />
        <Text style={{ fontWeight: '600', color: '#FF8C00', fontSize: 16 }}>
          New Reminder
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
