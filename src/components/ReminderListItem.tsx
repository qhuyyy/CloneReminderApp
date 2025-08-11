import { useState } from 'react';
import { Alert, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Reminder } from '../types/reminderTypes';
import { useMutation } from '@tanstack/react-query';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import AntDesign from 'react-native-vector-icons/AntDesign';

type ReminderListItemProps = {
  reminderItem: Reminder;
};

export default function ReminderListItem({
  reminderItem,
}: ReminderListItemProps) {
  const [isCompleted, setIsCompleted] = useState<boolean>(
    reminderItem?.completed,
  );

  return (
    <TouchableOpacity
      onPress={() => {}}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
        marginBottom: 20,
        borderBottomWidth: StyleSheet.hairlineWidth,
        borderBottomColor: 'grey',
        paddingBottom: 10,
      }}
    >
      {isCompleted ? (
        <MaterialCommunityIcons
          name="circle-slice-8"
          size={22}
          color="#FF8C00"
          style={{ alignSelf: 'flex-start' }}
        />
      ) : (
        <MaterialCommunityIcons
          name="checkbox-blank-circle-outline"
          size={22}
          color="grey"
          style={{ alignSelf: 'flex-start' }}
        />
      )}
      <View style={{ gap: 5, flexShrink: 1 }}>
        <Text style={{ fontSize: 15 }}>{reminderItem.reminder}</Text>
        {!!reminderItem.notes && (
          <Text style={{ fontSize: 13, color: 'grey' }}>
            {reminderItem.notes}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  );
}
