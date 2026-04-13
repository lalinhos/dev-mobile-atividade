import { useEffect, useState } from 'react';
import {
  StyleSheet, Text, View, TextInput, Pressable,
  SafeAreaView, Platform, Modal, Image
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import Checkbox from 'expo-checkbox';
import DateTimePicker from '@react-native-community/datetimepicker';
import { TaskList } from './src/components/TaskList';
import { addTask, deleteTask, getAllTasks, updateTask, TaskItem } from './src/utils/handle-api';

export default function App() {
  const [tasks, setTasks] = useState<TaskItem[]>([]);
  const [text, setText] = useState('');
  const [isUpdating, setIsUpdating] = useState(false);
  const [taskId, setTaskId] = useState('');
  const [modalVisible, setModalVisible] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [dueDate, setDueDate] = useState<Date | null>(null);
  const [showDatePicker, setShowDatePicker] = useState(false);

  useEffect(() => {
    getAllTasks(setTasks);
  }, []);

  const updateMode = (id: string, t: string, date?: string, done?: boolean) => {
    setIsUpdating(true);
    setText(t);
    setTaskId(id);
    setCompleted(done ?? false);
    setDueDate(date ? new Date(date) : null);
    setModalVisible(true);
  };

  const fecharModal = () => {
    setModalVisible(false);
    setText('');
    setIsUpdating(false);
    setTaskId('');
    setCompleted(false);
    setDueDate(null);
    setShowDatePicker(false);
  };

  const salvar = () => {
    const dueDateStr = dueDate ? dueDate.toISOString() : undefined;
    if (isUpdating) {
      updateTask(taskId, text, setTasks, setText, setIsUpdating, dueDateStr, completed);
    } else {
      addTask(text, setText, setTasks, dueDateStr, completed);
    }
    fecharModal();
  };

  const limparTudo = () => {
    setTasks([]);
  };

  return (
    <SafeAreaView style={styles.principal}>

      <View style={styles.cabecalho}>
        <Image
          source={{ uri: 'https://cdn-icons-png.flaticon.com/512/4697/4697260.png' }}
          style={{ width: 40, height: 40, marginBottom: 5 }}
        />
        <Text style={styles.titulo}>Meu App de Tarefas</Text>
        <Text>Total de itens: {tasks.length}</Text>
      </View>

      <TaskList
        tasks={tasks}
        onUpdate={updateMode}
        onDelete={(id) => deleteTask(id, setTasks)}
      />

      <View style={{ padding: 10, gap: 10 }}>
        <Pressable
          style={({ pressed }) => [
            styles.botaoAdd,
            pressed && { transform: [{ scale: 0.98 }], elevation: 2 }
          ]}
          onPress={() => setModalVisible(true)}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Nova Tarefa</Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.botaoLimpar,
            pressed && { transform: [{ scale: 0.98 }], elevation: 2 }
          ]}
          onPress={limparTudo}
        >
          <Text style={{ color: 'white', fontWeight: 'bold' }}>Apagar lista toda</Text>
        </Pressable>
      </View>

      <Modal
        visible={modalVisible}
        animationType="slide"
        transparent={true}
        onRequestClose={fecharModal}
      >
        <View style={styles.modalFundo}>
          <View style={styles.modalCaixa}>
            <Text style={styles.modalTitulo}>
              {isUpdating ? 'Editar Tarefa' : 'Nova Tarefa'}
            </Text>

            <TextInput
              style={styles.meuInput}
              placeholder="Escreva aqui..."
              value={text}
              onChangeText={(v) => setText(v)}
              maxLength={30}
            />

            <View style={styles.checkRow}>
              <Checkbox
                value={completed}
                onValueChange={setCompleted}
              />
              <Text style={{ marginLeft: 8 }}>Marcar como concluída</Text>
            </View>

            <Text
              style={styles.dataTexto}
              onPress={() => setShowDatePicker(true)}
            >
              {dueDate
                ? `Data limite: ${dueDate.toLocaleDateString('pt-BR')}`
                : 'Selecionar data limite'}
            </Text>

            {showDatePicker && (
              <DateTimePicker
                value={dueDate ?? new Date()}
                mode="date"
                display={Platform.OS === 'ios' ? 'spinner' : 'default'}
                onChange={(_, selectedDate) => {
                  setShowDatePicker(Platform.OS === 'ios');
                  if (selectedDate) setDueDate(selectedDate);
                }}
              />
            )}

            <Pressable
              style={({ pressed }) => [
                styles.botaoAdd,
                pressed && { transform: [{ scale: 0.98 }], elevation: 2 }
              ]}
              onPress={salvar}
            >
              <Text style={{ color: 'white', fontWeight: 'bold' }}>
                {isUpdating ? 'Editar' : 'Salvar'}
              </Text>
            </Pressable>

            <Pressable
              style={({ pressed }) => [
                styles.botaoCancelar,
                pressed && { transform: [{ scale: 0.98 }], elevation: 2 }
              ]}
              onPress={fecharModal}
            >
              <Text style={{ color: '#333', fontWeight: 'bold' }}>Cancelar</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <StatusBar style="auto" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  principal: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  cabecalho: {
    padding: 30,
    alignItems: 'center',
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  titulo: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  meuInput: {
    height: 50,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#333',
    borderRadius: 10,
    paddingHorizontal: 15,
    fontSize: 16,
    marginBottom: 12,
  },
  botaoAdd: {
    backgroundColor: '#007bff',
    paddingHorizontal: 20,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
    marginBottom: 8,
  },
  botaoLimpar: {
    backgroundColor: 'red',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 4,
  },
  modalFundo: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalCaixa: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
  },
  modalTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  checkRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  dataTexto: {
    color: '#007bff',
    marginBottom: 12,
    fontSize: 15,
  },
  botaoCancelar: {
    backgroundColor: '#ddd',
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 2,
  },
});