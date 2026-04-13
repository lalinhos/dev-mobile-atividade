import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Feather, AntDesign } from '@expo/vector-icons';
import { TaskItem } from '../utils/handle-api';

interface TaskItemProps {
  task: TaskItem;
  onUpdate: () => void;
  onDelete: () => void;
}

const TaskItemComponent: React.FC<TaskItemProps> = ({ task, onUpdate, onDelete }) => {
  return (
    <View style={styles.todo}>
      <View style={{ flex: 1 }}>
        <Text style={[styles.text, task.completed && { textDecorationLine: 'line-through' }]}>
          {task.text}
        </Text>

        {task.dueDate && (
          <Text style={styles.data}>
            Vence em: {new Date(task.dueDate).toLocaleDateString('pt-BR')}
          </Text>
        )}
      </View>

      <View style={styles.icons}>
        <Pressable
          onPress={onUpdate}
          style={({ pressed }) => [
            pressed && { transform: [{ scale: 0.98 }], elevation: 2 }
          ]}
        >
          <Feather name="edit" size={20} color="#fff" style={styles.icon} />
        </Pressable>

        <Pressable
          onPress={onDelete}
          style={({ pressed }) => [
            pressed && { transform: [{ scale: 0.98 }], elevation: 2 }
          ]}
        >
          <AntDesign name="delete" size={20} color="#fff" style={styles.icon} />
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  todo: {
    backgroundColor: '#000',
    paddingVertical: 24,
    paddingHorizontal: 32,
    borderRadius: 5,
    marginTop: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  text: {
    color: '#fff',
    fontSize: 16,
    flex: 1,
  },
  data: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 4,
  },
  icons: {
    flexDirection: 'row',
    gap: 16,
    marginLeft: 16,
  },
  icon: {
    padding: 2,
  },
});

export default TaskItemComponent;
