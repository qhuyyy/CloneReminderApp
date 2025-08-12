import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigations/RootStack';
import { InsertReminder } from '../types/reminderTypes';
import { useMutation, useQuery } from '@tanstack/react-query';
import {
  createReminder,
  deleteReminder,
  getReminderById,
  updateOldReminder,
} from '../services/reminderService';
import { queryClient } from '../../App';

type CreateUpdateScreenProps = NativeStackScreenProps<
  RootStackParamList,
  'CreateUpdate'
>;

const CreateUpdateScreen = ({ route, navigation }: CreateUpdateScreenProps) => {
  const [reminder, setReminder] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const reminderId = route.params.id;

  const { data, isLoading, error } = useQuery({
    queryKey: ['reminders', reminderId],
    queryFn: () => getReminderById(reminderId!),
    enabled: !!reminderId,
  });

  console.log(data);
  const { mutate: saveReminder, isPending } = useMutation({
    mutationFn: () => {
      let newReminder: InsertReminder = {
        reminder,
        userId: 1,
      };

      if (notes) {
        newReminder.notes = notes;
      }

      return createReminder(newReminder);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
      navigation.goBack();
    },
    onError: (error: any) => {
      Alert.alert('Error', error.message || 'Something went wrong');
    },
  });

  const { mutate: updateReminder } = useMutation({
    mutationFn: () => {
      if (reminderId === undefined) {
        throw new Error('No reminderId provided');
      }
      const newReminder = {
        reminder,
        notes: notes || null,
      };
      return updateOldReminder(reminderId, newReminder);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
      navigation.goBack();
    },
    onError: (error: any) => {
      Alert.alert('Error', error.message);
    },
  });

  const { mutate: removeReminder } = useMutation({
    mutationFn: () => {
      if (reminderId === undefined) {
        throw new Error('No reminderId provided');
      }
      return deleteReminder(Number(reminderId));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reminders'] });
      navigation.goBack();
    },
    onError: (error: any) => {
      Alert.alert('Error', error.message);
    },
  });

  const isSaveButtonDisabled = () => isPending || !reminder;

  const onDonePressed = () => {
    if (reminderId) {
      return updateReminder();
    }

    return saveReminder();
  };

  useEffect(() => {
    if (data) {
      setReminder(data.reminder);
      setNotes(data.notes);
    }
  }, [data]);

  if (isLoading) {
    return <ActivityIndicator size={'large'} style={{ marginTop: '20%' }} />;
  }

  if (error) {
    return (
      <Text
        style={{
          marginTop: '20%',
          fontWeight: 'bold',
          alignSelf: 'center',
        }}
      >
        {error.message}
      </Text>
    );
  }

  return (
    <SafeAreaView style={{ flex: 1, paddingHorizontal: 20 }}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          onPress={() => navigation.navigate('Home')}
          style={styles.iconContainer}
        >
          <Ionicons name="chevron-back-outline" size={24} color="#FF8C00" />
        </TouchableOpacity>
        <Text style={styles.headerText}>New Reminder</Text>
        <TouchableOpacity
          onPress={() => onDonePressed()}
          style={styles.iconContainer}
          disabled={isSaveButtonDisabled()}
        >
          <Ionicons name="checkmark-done-outline" size={24} color="#FF8C00" />
        </TouchableOpacity>
      </View>
      <View style={styles.inputBox}>
        <TextInput
          placeholder="Title"
          multiline
          value={reminder}
          onChangeText={setReminder}
        />
        <View style={styles.divider} />
        <TextInput
          placeholder="Notes"
          multiline
          value={notes}
          onChangeText={setNotes}
        />
      </View>
      {!!reminderId && (
        <TouchableOpacity
          onPress={() => removeReminder()}
          style={styles.inputBox}
        >
          <Text style={{ color: 'crimson', alignSelf: 'center' }}>Delete</Text>
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
};

export default CreateUpdateScreen;

const styles = StyleSheet.create({
  headerContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 20,
  },
  iconContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    fontWeight: 'bold',
    fontSize: 24,
    color: '#FF8C00',
  },
  divider: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'lightgrey',
  },
  inputBox: {
    backgroundColor: 'white',
    marginHorizontal: 15,
    marginTop: 20,
    borderRadius: 10,
    padding: 10,
    gap: 10,
  },
});
