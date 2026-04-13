import React from 'react';
import { FlatList, View } from 'react-native';
import { TaskItem } from '../utils/handle-api';
import TaskItemComponent from './TaskItem';

interface TaskListProps {
  tasks: TaskItem[];
  onUpdate: (id: string, text: string, dueDate?: string, completed?: boolean) => void;
  onDelete: (id: string) => void;
}

export const TaskList: React.FC<TaskListProps> = ({ tasks, onUpdate, onDelete }) => {
  return (
    <FlatList
      data={tasks}
      keyExtractor={(item) => item._id}
      contentContainerStyle={{ padding: 16 }}
      renderItem={({ item }) => (
        <TaskItemComponent
          task={item}
          onUpdate={() => onUpdate(item._id, item.text, item.dueDate, item.completed)}
          onDelete={() => onDelete(item._id)}
        />
      )}
    />
  );
};
