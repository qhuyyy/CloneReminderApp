import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Reminder } from '../types/reminderTypes';
import { useMutation } from '@tanstack/react-query';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { completeReminder } from '../services/reminderService';

type ReminderListItemProps = {
  reminderItem: Reminder;
  onEdit: () => void; // sửa type, không để {}
};

export default function ReminderListItem({
  reminderItem,
  onEdit,
}: ReminderListItemProps) {
  const [isCompleted, setIsCompleted] = useState<boolean>(
    reminderItem.completed,
  );

  const { mutate: completeTask } = useMutation({
    mutationFn: (isReminderCompleted: boolean) =>
      completeReminder(reminderItem.id, isReminderCompleted),
    onSuccess: data => {
      setIsCompleted(data.completed);
    },
    onError: error => {
      Alert.alert('Error', error.message);
    },
  });

  return (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginBottom: 10,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: 'grey',
        paddingVertical: 10,
      }}
    >
      <TouchableOpacity onPress={() => completeTask(isCompleted)}>
        <MaterialCommunityIcons
          name={
            isCompleted ? 'circle-slice-8' : 'checkbox-blank-circle-outline'
          }
          size={22}
          color={isCompleted ? '#FF8C00' : 'grey'}
          style={{ alignSelf: 'center', justifyContent: 'center' }}
        />
      </TouchableOpacity>

      <View style={{ gap: 5, flexShrink: 1 }}>
        <Text style={{ fontSize: 15 }}>{reminderItem.reminder}</Text>
        {!!reminderItem.notes && (
          <Text style={{ fontSize: 13, color: 'grey' }}>
            {reminderItem.notes}
          </Text>
        )}
      </View>

      {/* Nút info để edit */}
      <TouchableOpacity
        style={{
          alignSelf: 'center',
          justifyContent: 'center',
          marginLeft: 'auto',
          marginRight: 5,
        }}
        onPress={onEdit}
      >
        <AntDesign name="infocirlceo" size={17} color="#ff8c00" />
      </TouchableOpacity>
    </View>
  );
}
